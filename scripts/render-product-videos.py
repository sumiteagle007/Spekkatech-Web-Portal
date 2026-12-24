#!/usr/bin/env python3
"""Render distinct 1080p marketing videos for KaryaHR and ABsquareHR.

Uses only fictional demo names. Rebuild with:

    python3 scripts/render-product-videos.py
"""

from __future__ import annotations

import math
import os
import subprocess
import tempfile
from dataclasses import dataclass
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "products"
W, H = 1920, 1080
FPS = 30
SAFE_BOTTOM = 860

FONT_REG = "/usr/share/fonts/truetype/macos/Inter-Regular.ttf"
FONT_MED = "/usr/share/fonts/truetype/macos/Inter-Medium.ttf"
FONT_SEM = "/usr/share/fonts/truetype/macos/Inter-SemiBold.ttf"
FONT_BLD = "/usr/share/fonts/truetype/macos/Inter-Bold.ttf"


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


F = {
    "m28": font(FONT_MED, 28),
    "m32": font(FONT_MED, 32),
    "m36": font(FONT_MED, 36),
    "s36": font(FONT_SEM, 36),
    "s44": font(FONT_SEM, 44),
    "s52": font(FONT_SEM, 52),
    "b64": font(FONT_BLD, 64),
    "b80": font(FONT_BLD, 80),
}


def ease(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return 1 - (1 - t) ** 3


def lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


def mix(c1: tuple[int, int, int], c2: tuple[int, int, int], t: float) -> tuple[int, int, int]:
    return tuple(int(lerp(a, b, t)) for a, b in zip(c1, c2))  # type: ignore[return-value]


def rounded(draw: ImageDraw.ImageDraw, box, radius: int, fill, outline=None, width: int = 1) -> None:
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def text(draw: ImageDraw.ImageDraw, xy, value: str, fnt, fill) -> None:
    draw.text(xy, value, font=fnt, fill=fill)


@dataclass
class Theme:
    name: str
    duration: float
    bg: tuple[int, int, int]
    bg2: tuple[int, int, int]
    surface: tuple[int, int, int]
    ink: tuple[int, int, int]
    muted: tuple[int, int, int]
    brand: tuple[int, int, int]
    accent: tuple[int, int, int]
    demo_org: str
    scenes: list[tuple[float, str, str]]
    music: tuple[int, int, int]
    poster_at: float


KARYA = Theme(
    name="KaryaHR",
    duration=65.0,
    bg=(18, 8, 42),
    bg2=(11, 6, 24),
    surface=(27, 16, 58),
    ink=(248, 250, 252),
    muted=(196, 181, 253),
    brand=(99, 102, 241),
    accent=(34, 211, 238),
    demo_org="Cedar & Pine Logistics",
    scenes=[
        (0.0, "Spekka Tech presents KaryaHR", "One unified HRMS for shift-driven teams"),
        (6.0, "Dashboard", "Punch card, KPI cards, and command palette"),
        (14.0, "People", "Directory, asset issue and return, and org chart"),
        (23.0, "Duty window", "Overnight shift on one duty date, roster, regularization"),
        (34.0, "Breaks", "Start and end a break, then review team presence"),
        (43.0, "Leave and payroll", "Inbox approval, stage lock, and payslip"),
        (52.0, "Security", "Tenant isolation, role access, and support access"),
        (58.0, "KaryaHR by Spekka Tech", "Request a demo at spekkatech.com"),
    ],
    music=(196, 247, 294),
    poster_at=9.0,
)

ABSQUARE = Theme(
    name="ABsquareHR",
    duration=70.0,
    bg=(7, 20, 38),
    bg2=(5, 16, 28),
    surface=(14, 33, 59),
    ink=(255, 248, 242),
    muted=(215, 227, 240),
    brand=(7, 20, 38),
    accent=(240, 68, 25),
    demo_org="ABsquare demo workspace",
    scenes=[
        (0.0, "ABsquareHR", "Workforce and multi-SOW production for US healthcare RCM"),
        (6.0, "Overnight duty window", "A night shift stays on one duty date"),
        (15.0, "HRMS sweep", "Directory, org chart, breaks, and team presence"),
        (24.0, "SOW catalog", "The 13 statements of work in ABsquareHR source"),
        (36.0, "Earned hours", "Quantity versus hourly target, then efficiency"),
        (48.0, "Governance", "Remarks, SOW audit trail, and PHI-free design"),
        (64.0, "ABsquareHR, powered by Spekka Tech", "Book a demo at spekkatech.com"),
    ],
    music=(174, 220, 261),
    poster_at=28.0,
)

SOWS = [
    "Patient Demographics / Registration",
    "Eligibility & Benefits Verification (EV)",
    "Prior Authorization (PA)",
    "Medical Coding",
    "Charge Entry",
    "Claim Scrubbing & Submission",
    "Payment Posting (ERA / EOB)",
    "AR Calling / Follow-Up",
    "Denial Management & Appeals",
    "Credit Balance & Refunds",
    "Patient Billing & Collections",
    "Quality Assurance (QA / Audit)",
    "Credentialing & Enrollment",
]

_BG_CACHE: dict[str, Image.Image] = {}


def base_bg(theme: Theme) -> Image.Image:
    cached = _BG_CACHE.get(theme.name)
    if cached is not None:
        return cached
    img = Image.new("RGB", (W, H), theme.bg)
    draw = ImageDraw.Draw(img)
    for y in range(H):
        draw.line((0, y, W, y), fill=mix(theme.bg, theme.bg2, y / (H - 1)))
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.ellipse((1280, -120, 2060, 520), fill=theme.accent + (40,))
    img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
    _BG_CACHE[theme.name] = img
    return img


def paint_bg(img: Image.Image, theme: Theme) -> None:
    img.paste(base_bg(theme))


def scene_at(theme: Theme, t: float) -> tuple[int, float]:
    idx = 0
    for i, (start, _, _) in enumerate(theme.scenes):
        if t >= start:
            idx = i
    return idx, t - theme.scenes[idx][0]


def pill_ink(theme: Theme) -> tuple[int, int, int]:
    return (255, 255, 255) if theme.name == "ABsquareHR" else (15, 23, 42)


def draw_shell(draw: ImageDraw.ImageDraw, theme: Theme, title: str) -> None:
    rounded(draw, (48, 36, 1872, SAFE_BOTTOM), 32, theme.surface)
    text(draw, (84, 60), theme.name, F["s44"], theme.ink)
    text(draw, (84, 118), title, F["m32"], theme.muted)
    rounded(draw, (1548, 64, 1828, 124), 28, theme.accent)
    text(draw, (1584, 76), "Fictional demo", F["m28"], pill_ink(theme))


def draw_title(draw: ImageDraw.ImageDraw, theme: Theme, headline: str, sub: str) -> None:
    text(draw, (120, 340), headline, F["b80"], theme.ink)
    text(draw, (120, 460), sub, F["s44"], theme.muted)
    draw.rectangle((120, 540, 420, 552), fill=theme.accent)
    text(draw, (120, 760), "Fictional sample records only", F["m32"], theme.muted)


def draw_karya_dashboard(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_shell(draw, theme, "Dashboard")
    rounded(draw, (84, 180, 760, 820), 28, mix(theme.surface, theme.ink, 0.06))
    text(draw, (120, 216), "Punch card", F["s44"], theme.ink)
    text(draw, (120, 286), "Leela Nair  ·  EMP-1021", F["m32"], theme.muted)
    text(draw, (120, 360), "Night shift  22:00–06:00", F["s36"], theme.ink)
    rounded(draw, (120, 450, 700, 560), 24, theme.accent)
    text(draw, (250, 480), "Punch In", F["s44"], pill_ink(theme))
    text(draw, (120, 600), "Active duty window", F["m32"], theme.muted)
    text(draw, (120, 656), "20:00 to 10:00 next day", F["s36"], theme.ink)

    cards = [
        ("Today’s attendance", "Present"),
        ("Available paid leave", "8.0 days"),
        ("Team attendance", "11 / 12"),
        ("Pending action items", "3"),
    ]
    for i, (label, value) in enumerate(cards):
        x = 800 + (i % 2) * 510
        y = 180 + (i // 2) * 250
        rounded(draw, (x, y, x + 480, y + 220), 24, mix(theme.surface, theme.ink, 0.06))
        text(draw, (x + 28, y + 36), label, F["m32"], theme.muted)
        text(draw, (x + 28, y + 100), value, F["s52"], theme.ink)

    if local > 3.2:
        rounded(draw, (800, 690, 1788, 820), 24, mix(theme.surface, theme.accent, 0.18))
        text(draw, (836, 728), "Command palette   ⌘K", F["s36"], theme.ink)


def draw_karya_mobile(draw: ImageDraw.ImageDraw, theme: Theme) -> None:
    draw_shell(draw, theme, "Mobile punch view")
    rounded(draw, (700, 180, 1220, 820), 48, mix(theme.bg, theme.ink, 0.08), outline=theme.accent, width=6)
    text(draw, (760, 230), "Leela Nair", F["s44"], theme.ink)
    text(draw, (760, 300), "EMP-1021", F["m32"], theme.muted)
    text(draw, (760, 380), "Night shift", F["s36"], theme.ink)
    rounded(draw, (760, 470, 1160, 590), 24, theme.accent)
    text(draw, (860, 504), "Punch In", F["s44"], pill_ink(theme))
    text(draw, (760, 640), "11 / 12 present", F["s36"], theme.ink)
    text(draw, (760, 710), "Responsive web view", F["m32"], theme.muted)


def draw_karya_people(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    if local < 4.5:
        draw_shell(draw, theme, "Employee directory")
        rows = [
            ("EMP-1021", "Leela Nair", "People Operations"),
            ("EMP-1022", "Arjun Patel", "Warehouse Lead"),
            ("EMP-1023", "Sana Qureshi", "Finance Partner"),
        ]
        for i, (code, name, role) in enumerate(rows):
            y = 190 + i * 200
            rounded(draw, (84, y, 1836, y + 176), 24, mix(theme.surface, theme.ink, 0.06))
            text(draw, (120, y + 36), name, F["s44"], theme.ink)
            text(draw, (120, y + 100), code, F["m32"], theme.muted)
            text(draw, (980, y + 64), role, F["s36"], theme.ink)
        return
    if local < 7.2:
        draw_shell(draw, theme, "Asset register")
        rounded(draw, (84, 200, 1836, 420), 24, mix(theme.surface, theme.ink, 0.06))
        text(draw, (120, 240), "Laptop CP-441 issued", F["s44"], theme.ink)
        text(draw, (120, 320), "Arjun Patel  ·  EMP-1022", F["m32"], theme.muted)
        rounded(draw, (84, 460, 1836, 680), 24, mix(theme.surface, theme.ink, 0.06))
        text(draw, (120, 500), "Headset returned", F["s44"], theme.ink)
        text(draw, (120, 580), "Sana Qureshi  ·  EMP-1023", F["m32"], theme.muted)
        return
    draw_shell(draw, theme, "Org chart")
    nodes = [
        (760, 190, "Leela Nair", "People Operations"),
        (160, 470, "Arjun Patel", "Warehouse Lead"),
        (760, 470, "Sana Qureshi", "Finance Partner"),
        (1360, 470, "Rohit Sen", "Shift Supervisor"),
    ]
    draw.line((980, 310, 380, 470), fill=theme.accent, width=6)
    draw.line((980, 310, 980, 470), fill=theme.accent, width=6)
    draw.line((980, 310, 1580, 470), fill=theme.accent, width=6)
    for x, y, name, role in nodes:
        rounded(draw, (x, y, x + 440, y + 150), 22, mix(theme.surface, theme.ink, 0.08))
        text(draw, (x + 28, y + 28), name, F["s36"], theme.ink)
        text(draw, (x + 28, y + 84), role, F["m28"], theme.muted)


def draw_karya_duty(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    if local < 5.5:
        draw_shell(draw, theme, "Duty-window timeline")
        text(draw, (84, 190), "Leela Nair  ·  Night shift 22:00–06:00", F["s44"], theme.ink)
        text(draw, (84, 260), "One duty date, even after midnight", F["m32"], theme.muted)
        hours = [("20:00", False), ("22:00", True), ("00:00", True), ("06:00", True), ("10:00", False)]
        for i, (label, active) in enumerate(hours):
            x = 84 + i * 360
            fill = theme.accent if active else mix(theme.surface, theme.ink, 0.1)
            rounded(draw, (x, 360, x + 320, 520), 22, fill)
            text(draw, (x + 80, 410), label, F["s44"], pill_ink(theme) if active else theme.muted)
        text(draw, (84, 580), "Punch at 00:40 stays on the overnight duty date.", F["s36"], theme.ink)
        text(draw, (84, 660), "Window opens 20:00 and closes 10:00.", F["m32"], theme.muted)
        return
    if local < 8.4:
        draw_shell(draw, theme, "Roster")
        rows = [("Leela Nair", "Night"), ("Arjun Patel", "General"), ("Rohit Sen", "Rotating")]
        for i, (name, shift) in enumerate(rows):
            y = 200 + i * 200
            rounded(draw, (84, y, 1836, y + 176), 24, mix(theme.surface, theme.ink, 0.06))
            text(draw, (120, y + 56), name, F["s44"], theme.ink)
            rounded(draw, (1400, y + 48, 1760, y + 128), 22, theme.accent)
            text(draw, (1460, y + 66), shift, F["s36"], pill_ink(theme))
        return
    draw_shell(draw, theme, "Inbox")
    items = [
        ("Regularization", "Arjun Patel  ·  missed OUT punch"),
        ("On duty", "Rohit Sen  ·  warehouse visit"),
    ]
    for i, (kind, detail) in enumerate(items):
        y = 210 + i * 280
        rounded(draw, (84, y, 1836, y + 240), 24, mix(theme.surface, theme.ink, 0.06))
        text(draw, (120, y + 48), kind, F["s44"], theme.ink)
        text(draw, (120, y + 130), detail, F["m32"], theme.muted)


def draw_karya_breaks(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    if local < 4.5:
        draw_shell(draw, theme, "Breaks")
        state = "In progress" if local < 2.4 else "Closed"
        rounded(draw, (84, 210, 1836, 470), 28, mix(theme.surface, theme.ink, 0.06))
        text(draw, (120, 260), "Arjun Patel  ·  Meal break", F["s44"], theme.ink)
        text(draw, (120, 350), state, F["s52"], theme.accent)
        text(draw, (84, 540), "Start and end a break inside the duty window.", F["s36"], theme.ink)
        text(draw, (84, 620), "An open break closes when that window ends.", F["m32"], theme.muted)
        return
    draw_shell(draw, theme, "Break summary and team presence")
    rounded(draw, (84, 200, 900, 780), 28, mix(theme.surface, theme.ink, 0.06))
    text(draw, (120, 250), "Today’s breaks", F["s44"], theme.ink)
    text(draw, (120, 350), "3 breaks", F["s52"], theme.ink)
    text(draw, (120, 440), "48 min total", F["s44"], theme.accent)
    rounded(draw, (960, 200, 1836, 780), 28, mix(theme.surface, theme.ink, 0.06))
    text(draw, (1000, 250), "Team attendance", F["s44"], theme.ink)
    text(draw, (1000, 360), "11 / 12", F["b80"], theme.ink)
    text(draw, (1000, 480), "Present today", F["s36"], theme.muted)


def draw_karya_payroll(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    if local < 4.2:
        draw_shell(draw, theme, "Leave inbox")
        rounded(draw, (84, 210, 1836, 500), 28, mix(theme.surface, theme.ink, 0.06))
        text(draw, (120, 260), "Sana Qureshi", F["s52"], theme.ink)
        text(draw, (120, 350), "Casual leave  ·  2 days", F["s36"], theme.muted)
        status = "Approved" if local > 2.2 else "Pending"
        text(draw, (1400, 320), status, F["s44"], theme.accent)
        return
    draw_shell(draw, theme, "Payroll lock and payslip")
    stages = ["Draft", "Dry-run", "Approved", "Finalized"]
    active = min(3, int((local - 4.2) / 1.2))
    for i, stage in enumerate(stages):
        x = 84 + i * 450
        fill = theme.accent if i <= active else mix(theme.surface, theme.ink, 0.1)
        rounded(draw, (x, 190, x + 420, 290), 20, fill)
        text(draw, (x + 28, 216), stage, F["s36"], pill_ink(theme) if i <= active else theme.muted)
    rounded(draw, (84, 340, 1836, 800), 28, mix(theme.surface, theme.ink, 0.06))
    text(draw, (120, 380), "Payslip  ·  Leela Nair  ·  EMP-1021", F["s44"], theme.ink)
    text(draw, (120, 470), "Gross  ₹ 62,000", F["s36"], theme.ink)
    text(draw, (120, 540), "EPF + ESI + PT + TDS", F["s36"], theme.muted)
    text(draw, (120, 620), "Net pay  ₹ 51,480", F["s52"], theme.accent)
    text(draw, (120, 710), "Fictional sample figures", F["m32"], theme.muted)


def draw_karya_security(draw: ImageDraw.ImageDraw, theme: Theme) -> None:
    draw_shell(draw, theme, "Workspace security")
    items = [
        ("Tenant isolation", "Each company stays in its own workspace."),
        ("Role access", "Privileged roles use TOTP MFA."),
        ("Support access", "Consent-based and read-only."),
    ]
    for i, (title, detail) in enumerate(items):
        y = 190 + i * 210
        rounded(draw, (84, y, 1836, y + 186), 24, mix(theme.surface, theme.ink, 0.06))
        text(draw, (120, y + 36), title, F["s44"], theme.ink)
        text(draw, (120, y + 104), detail, F["m32"], theme.muted)


def draw_abs_duty(draw: ImageDraw.ImageDraw, theme: Theme) -> None:
    draw_shell(draw, theme, "Overnight duty window")
    text(draw, (84, 190), "Nisha Kapoor  ·  Night shift 22:00–06:00", F["s44"], theme.ink)
    text(draw, (84, 260), "Branch timezone on this demo sheet: Asia/Kolkata", F["m32"], theme.muted)
    hours = [("20:00", False), ("22:00", True), ("00:00", True), ("06:00", True), ("10:00", False)]
    for i, (label, active) in enumerate(hours):
        x = 84 + i * 360
        fill = theme.accent if active else mix(theme.surface, theme.ink, 0.1)
        rounded(draw, (x, 360, x + 320, 520), 22, fill)
        text(draw, (x + 80, 410), label, F["s44"], pill_ink(theme) if active else theme.muted)
    text(draw, (84, 580), "A punch after midnight stays on the overnight duty date.", F["s36"], theme.ink)
    text(draw, (84, 660), "Active duty window is shown on attendance.", F["m32"], theme.muted)


def draw_abs_hrms(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    if local < 3.0:
        draw_shell(draw, theme, "Employee directory")
        rows = [("EMP-2041", "Kiran Shah", "HR Business Partner"), ("EMP-2042", "Nisha Kapoor", "Payroll Analyst")]
        for i, (code, name, role) in enumerate(rows):
            y = 200 + i * 280
            rounded(draw, (84, y, 1836, y + 240), 24, mix(theme.surface, theme.ink, 0.06))
            text(draw, (120, y + 48), name, F["s52"], theme.ink)
            text(draw, (120, y + 130), f"{code}  ·  {role}", F["m32"], theme.muted)
        return
    if local < 6.0:
        draw_shell(draw, theme, "Org chart and breaks")
        rounded(draw, (84, 200, 900, 780), 28, mix(theme.surface, theme.ink, 0.06))
        text(draw, (120, 250), "Kiran Shah", F["s44"], theme.ink)
        text(draw, (120, 320), "HR Business Partner", F["m32"], theme.muted)
        text(draw, (120, 430), "Nisha Kapoor", F["s44"], theme.ink)
        text(draw, (120, 500), "Reports to Kiran Shah", F["m32"], theme.muted)
        rounded(draw, (960, 200, 1836, 780), 28, mix(theme.surface, theme.ink, 0.06))
        text(draw, (1000, 250), "Breaks", F["s44"], theme.ink)
        text(draw, (1000, 360), "Meal break", F["s36"], theme.muted)
        text(draw, (1000, 450), "Closed  ·  28 min", F["s44"], theme.accent)
        return
    draw_shell(draw, theme, "Team presence")
    text(draw, (84, 220), "Team attendance", F["s44"], theme.muted)
    text(draw, (84, 300), "9 / 10 present", F["b80"], theme.ink)
    rounded(draw, (84, 460, 1200, 780), 28, mix(theme.surface, theme.ink, 0.06))
    text(draw, (120, 520), "Desktop dashboard", F["s44"], theme.ink)
    text(draw, (120, 600), "Punch card and KPI cards", F["m32"], theme.muted)
    rounded(draw, (1280, 200, 1780, 780), 40, mix(theme.bg, theme.ink, 0.08), outline=theme.accent, width=4)
    text(draw, (1330, 260), "Mobile", F["s44"], theme.ink)
    text(draw, (1330, 360), "Punch In", F["s36"], theme.muted)
    rounded(draw, (1330, 450, 1730, 560), 22, theme.accent)
    text(draw, (1440, 480), "Punch", F["s36"], pill_ink(theme))


def draw_abs_sows(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_shell(draw, theme, "SOW catalog")
    page = min(3, int(local / 3))
    names = SOWS[page * 4 : page * 4 + 4]
    text(draw, (84, 176), f"SOW catalog  ·  page {page + 1} of 4  ·  13 in source", F["m32"], theme.muted)
    for i, name in enumerate(names):
        y = 240 + i * 140
        rounded(draw, (84, y, 1836, y + 120), 20, mix(theme.surface, theme.ink, 0.06))
        text(draw, (120, y + 34), name, F["s44"], theme.ink)


def draw_abs_earned(draw: ImageDraw.ImageDraw, theme: Theme) -> None:
    draw_shell(draw, theme, "Earned hours")
    rows = [
        ("Patient Demographics / Registration", "42 accounts", "Target 20 / hour", "126 earned min"),
        ("Charge Entry", "30 claims", "Target 15 / hour", "120 earned min"),
        ("Payment Posting (ERA / EOB)", "25 line items", "Target 25 / hour", "60 earned min"),
    ]
    for i, (name, qty, target, earned) in enumerate(rows):
        y = 180 + i * 150
        rounded(draw, (84, y, 1836, y + 134), 20, mix(theme.surface, theme.ink, 0.06))
        text(draw, (120, y + 18), name, F["s36"], theme.ink)
        text(draw, (120, y + 74), f"{qty}  ·  {target}", F["m28"], theme.muted)
        text(draw, (1380, y + 42), earned, F["s36"], theme.accent)
    text(draw, (84, 640), "Night shift 22:00–06:00  ·  expected net 420 min", F["m32"], theme.ink)
    text(draw, (84, 694), "Worked 480 − breaks 60 − training 30 − downtime 15 = net 375", F["m32"], theme.ink)
    text(draw, (84, 748), "Earned 306  ·  raw 72.86%  ·  adjusted 81.60%  ·  utilization 89.29%", F["m32"], theme.muted)
    text(draw, (84, 800), "Fictional sample using the production module fields", F["m28"], theme.muted)


def draw_abs_governance(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_shell(draw, theme, "Governance")
    if local < 8:
        rounded(draw, (84, 190, 1836, 430), 24, mix(theme.surface, theme.ink, 0.06))
        text(draw, (120, 230), "Remarks", F["s44"], theme.ink)
        text(draw, (120, 310), "Required when net hours are below expected.", F["m32"], theme.muted)
        rounded(draw, (84, 470, 1836, 780), 24, mix(theme.surface, theme.ink, 0.06))
        text(draw, (120, 520), "PHI-free production", F["s44"], theme.ink)
        text(draw, (120, 600), "Remarks with Social Security number patterns are rejected.", F["m32"], theme.muted)
        text(draw, (120, 670), "No patient records are shown in this demo.", F["m32"], theme.muted)
        return
    rounded(draw, (84, 190, 1836, 430), 24, mix(theme.surface, theme.ink, 0.06))
    text(draw, (120, 230), "SOW audit trail", F["s44"], theme.ink)
    text(draw, (120, 310), "Append-only catalog, client, and target changes.", F["m32"], theme.muted)
    rounded(draw, (84, 470, 1836, 780), 24, mix(theme.surface, theme.ink, 0.06))
    text(draw, (120, 520), "CREATE  ·  Charge Entry target updated", F["s36"], theme.ink)
    text(draw, (120, 600), "Fictional audit row  ·  no live client data", F["m32"], theme.muted)


def render_frame(theme: Theme, t: float) -> Image.Image:
    img = Image.new("RGB", (W, H), theme.bg)
    paint_bg(img, theme)
    draw = ImageDraw.Draw(img)
    idx, local = scene_at(theme, t)
    if theme.name == "KaryaHR":
        drawers = [
            lambda: draw_title(draw, theme, "Spekka Tech presents KaryaHR", "One unified HRMS for shift-driven teams."),
            lambda: draw_karya_mobile(draw, theme) if local > 5.6 else draw_karya_dashboard(draw, theme, local),
            lambda: draw_karya_people(draw, theme, local),
            lambda: draw_karya_duty(draw, theme, local),
            lambda: draw_karya_breaks(draw, theme, local),
            lambda: draw_karya_payroll(draw, theme, local),
            lambda: draw_karya_security(draw, theme),
            lambda: draw_title(draw, theme, "KaryaHR by Spekka Tech", "Request a demo at spekkatech.com"),
        ]
    else:
        drawers = [
            lambda: draw_title(
                draw,
                theme,
                "ABsquareHR",
                "Workforce and multi-SOW production for US healthcare RCM.",
            ),
            lambda: draw_abs_duty(draw, theme),
            lambda: draw_abs_hrms(draw, theme, local),
            lambda: draw_abs_sows(draw, theme, local),
            lambda: draw_abs_earned(draw, theme),
            lambda: draw_abs_governance(draw, theme, local),
            lambda: draw_title(draw, theme, "ABsquareHR, powered by Spekka Tech", "Book a demo at spekkatech.com"),
        ]
    drawers[idx]()
    return img


def write_vtt(theme: Theme, path: Path) -> None:
    lines = ["WEBVTT", ""]
    for i, (start, title, caption) in enumerate(theme.scenes):
        end = theme.scenes[i + 1][0] if i + 1 < len(theme.scenes) else theme.duration
        lines += [str(i + 1), f"{fmt(start)} --> {fmt(end)} line:-1", title, ""]
    path.write_text("\n".join(lines), encoding="utf-8")


def fmt(seconds: float) -> str:
    ms = int(round(seconds * 1000))
    h, rem = divmod(ms, 3_600_000)
    m, rem = divmod(rem, 60_000)
    s, milli = divmod(rem, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{milli:03d}"


def make_bed(theme: Theme, path: Path) -> None:
    f1, f2, f3 = theme.music
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-f",
            "lavfi",
            "-i",
            f"sine=frequency={f1}:sample_rate=44100:duration={theme.duration}",
            "-f",
            "lavfi",
            "-i",
            f"sine=frequency={f2}:sample_rate=44100:duration={theme.duration}",
            "-f",
            "lavfi",
            "-i",
            f"sine=frequency={f3}:sample_rate=44100:duration={theme.duration}",
            "-filter_complex",
            f"[0][1][2]amix=inputs=3:normalize=0,volume=0.045,afade=t=in:st=0:d=1.6,afade=t=out:st={theme.duration - 2.2}:d=2.2",
            str(path),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def encode(theme: Theme, slug: str) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    frames = int(theme.duration * FPS)
    poster_at = int(theme.poster_at * FPS)
    silent_fd, silent_name = tempfile.mkstemp(suffix=".mp4")
    bed_fd, bed_name = tempfile.mkstemp(suffix=".wav")
    os.close(silent_fd)
    os.close(bed_fd)
    silent = Path(silent_name)
    bed = Path(bed_name)
    proc = subprocess.Popen(
        [
            "ffmpeg",
            "-y",
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-s",
            f"{W}x{H}",
            "-r",
            str(FPS),
            "-i",
            "-",
            "-c:v",
            "libx264",
            "-pix_fmt",
            "yuv420p",
            "-profile:v",
            "high",
            "-crf",
            "26",
            "-preset",
            "medium",
            "-an",
            str(silent),
        ],
        stdin=subprocess.PIPE,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    assert proc.stdin is not None
    try:
        for i in range(frames):
            frame = render_frame(theme, i / FPS)
            if i == poster_at:
                frame.save(OUT / f"{slug}-poster.jpg", quality=86, optimize=True)
            proc.stdin.write(frame.tobytes())
        proc.stdin.close()
        if proc.wait() != 0:
            raise RuntimeError(f"ffmpeg video encode failed for {slug}")
        make_bed(theme, bed)
        mp4 = OUT / f"{slug}.mp4"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-i",
                str(silent),
                "-i",
                str(bed),
                "-c:v",
                "copy",
                "-c:a",
                "aac",
                "-b:a",
                "96k",
                "-shortest",
                "-movflags",
                "+faststart",
                str(mp4),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        write_vtt(theme, OUT / f"{slug}.vtt")
        print(f"wrote {mp4} ({mp4.stat().st_size} bytes)")
    finally:
        silent.unlink(missing_ok=True)
        bed.unlink(missing_ok=True)


def main() -> None:
    encode(KARYA, "karyahr")
    encode(ABSQUARE, "absquarehr")


if __name__ == "__main__":
    main()
