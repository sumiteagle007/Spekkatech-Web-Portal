#!/usr/bin/env python3
"""Render distinct 1080p marketing videos for KaryaHR and ABsquareHR.

Uses only fictional demo names. Rebuild with:

    python3 scripts/render-product-videos.py
"""

from __future__ import annotations

import math
import shutil
import subprocess
import tempfile
from dataclasses import dataclass
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "products"
W, H = 1920, 1080
FPS = 24

FONT_REG = "/usr/share/fonts/truetype/macos/Inter-Regular.ttf"
FONT_MED = "/usr/share/fonts/truetype/macos/Inter-Medium.ttf"
FONT_SEM = "/usr/share/fonts/truetype/macos/Inter-SemiBold.ttf"
FONT_BLD = "/usr/share/fonts/truetype/macos/Inter-Bold.ttf"


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


F = {
    "r18": font(FONT_REG, 18),
    "r22": font(FONT_REG, 22),
    "r26": font(FONT_REG, 26),
    "m20": font(FONT_MED, 20),
    "m24": font(FONT_MED, 24),
    "m28": font(FONT_MED, 28),
    "s28": font(FONT_SEM, 28),
    "s36": font(FONT_SEM, 36),
    "s48": font(FONT_SEM, 48),
    "b56": font(FONT_BLD, 56),
    "b72": font(FONT_BLD, 72),
    "b92": font(FONT_BLD, 92),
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
    bg: tuple[int, int, int]
    bg2: tuple[int, int, int]
    surface: tuple[int, int, int]
    ink: tuple[int, int, int]
    muted: tuple[int, int, int]
    brand: tuple[int, int, int]
    accent: tuple[int, int, int]
    card: tuple[int, int, int]
    line: tuple[int, int, int]
    demo_org: str
    people: list[tuple[str, str, str]]
    scenes: list[tuple[float, str, str]]


KARYA = Theme(
    name="KaryaHR",
    bg=(18, 8, 42),
    bg2=(11, 6, 24),
    surface=(27, 16, 58),
    ink=(248, 250, 252),
    muted=(196, 181, 253),
    brand=(99, 102, 241),
    accent=(34, 211, 238),
    card=(255, 255, 255),
    line=(226, 232, 240),
    demo_org="Cedar & Pine Logistics",
    people=[
        ("Leela Nair", "People Operations", "Bengaluru"),
        ("Arjun Patel", "Warehouse Lead", "Pune"),
        ("Sana Qureshi", "Finance Partner", "Hyderabad"),
        ("Rohit Sen", "Shift Supervisor", "Kolkata"),
    ],
    scenes=[
        (0.0, "KaryaHR", "HRMS and India payroll for growing companies"),
        (4.5, "Employee records", "Fictional workspace: Cedar & Pine Logistics"),
        (9.5, "Attendance and leave", "GPS punch, shifts, and leave in one ledger"),
        (15.0, "India payroll", "Dry-run, statutory deductions, and payslips"),
        (20.5, "Hiring to exit", "Recruitment, onboarding, expenses, and F&F"),
        (25.5, "Request a KaryaHR demo", "spekkatech.com/contact?product=karyahr"),
    ],
)

ABSQUARE = Theme(
    name="ABsquareHR",
    bg=(7, 20, 38),
    bg2=(5, 16, 28),
    surface=(14, 33, 59),
    ink=(255, 248, 242),
    muted=(215, 227, 240),
    brand=(7, 20, 38),
    accent=(240, 68, 25),
    card=(255, 255, 255),
    line=(234, 223, 212),
    demo_org="ABsquare demo workspace",
    people=[
        ("Kiran Shah", "HR Business Partner", "Mumbai"),
        ("Nisha Kapoor", "Payroll Analyst", "Noida"),
        ("Dev Malhotra", "Engineering Manager", "Pune"),
        ("Farah Khan", "Talent Partner", "Bengaluru"),
    ],
    scenes=[
        (0.0, "ABsquareHR", "People operations for ABsquare Solutions"),
        (4.5, "ABsquare workspace", "Fictional demo records, not live employee data"),
        (9.5, "Shifts and rosters", "Fixed, night, and rotational schedules"),
        (15.0, "Payroll lock", "Review a dry-run, then approve and finalize"),
        (20.5, "Talent pipeline", "Requisitions, interviews, and offer letters"),
        (25.5, "Request an ABsquareHR demo", "spekkatech.com/contact?product=absquarehr"),
    ],
)


def scene_at(theme: Theme, t: float) -> tuple[int, float, str, str]:
    idx = 0
    for i, (start, _, _) in enumerate(theme.scenes):
        if t >= start:
            idx = i
    start, title, caption = theme.scenes[idx]
    local = t - start
    return idx, local, title, caption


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
    glow = theme.accent + (48,)
    od.ellipse((1180, -80, 1980, 620), fill=glow)
    od.ellipse((-220, 620, 720, 1280), fill=theme.brand + (36,))
    img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
    _BG_CACHE[theme.name] = img
    return img


def paint_bg(img: Image.Image, theme: Theme, t: float) -> None:
    img.paste(base_bg(theme))
    drift = int(24 * math.sin(t / 3.2))
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.ellipse((1240 + drift, 40, 1860 + drift, 520), fill=theme.accent + (28,))
    img.paste(Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB"))


def draw_chrome(draw: ImageDraw.ImageDraw, theme: Theme, title: str) -> None:
    rounded(draw, (80, 70, 1840, 1010), 36, theme.surface, outline=mix(theme.surface, theme.ink, 0.12), width=2)
    text(draw, (120, 100), theme.name, F["s36"], theme.ink)
    text(draw, (120, 150), title, F["m24"], theme.muted)
    pill = theme.accent if theme.name == "ABsquareHR" else theme.brand
    rounded(draw, (1540, 108, 1788, 156), 24, pill)
    text(draw, (1570, 118), "Fictional demo", F["m20"], (255, 255, 255) if theme.name == "ABsquareHR" else (15, 23, 42))


def draw_title(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    a = ease(local / 0.8)
    y = int(lerp(430, 390, a))
    text(draw, (160, y), theme.name, F["b92"], theme.ink)
    subtitle = theme.scenes[0][2]
    text(draw, (160, y + 120), subtitle, F["s36"], theme.muted)
    bar_w = int(lerp(0, 280, a))
    draw.rectangle((160, y + 190, 160 + bar_w, y + 198), fill=theme.accent)
    text(draw, (160, 860), "Marketing preview  ·  sample data only", F["m24"], theme.muted)


def draw_people(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_chrome(draw, theme, theme.demo_org)
    headers = ["Name", "Role", "Location", "Status"]
    xs = [140, 560, 1040, 1460]
    for x, h in zip(xs, headers):
        text(draw, (x, 230), h, F["m20"], theme.muted)
    for i, (name, role, city) in enumerate(theme.people):
        appear = ease((local - i * 0.18) / 0.45)
        if appear <= 0:
            continue
        y = 290 + i * 140
        card = mix(theme.surface, theme.card, 0.08 + 0.06 * appear)
        rounded(draw, (120, y, 1800, y + 120), 22, card)
        text(draw, (140, y + 28), name, F["s28"], theme.ink)
        text(draw, (140, y + 70), "EMP-10" + str(i + 21), F["r18"], theme.muted)
        text(draw, (560, y + 42), role, F["m24"], theme.ink)
        text(draw, (1040, y + 42), city, F["m24"], theme.ink)
        status_color = theme.accent if i != 2 else theme.brand
        rounded(draw, (1460, y + 38, 1620, y + 82), 18, status_color)
        text(draw, (1484, y + 46), "Active", F["m20"], (255, 255, 255) if theme.name == "ABsquareHR" or i == 2 else (15, 23, 42))


def draw_attendance_karya(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_chrome(draw, theme, "Attendance and leave")
    rounded(draw, (120, 220, 900, 940), 28, mix(theme.surface, (255, 255, 255), 0.06))
    text(draw, (160, 260), "Leela Nair  ·  Bengaluru branch", F["s28"], theme.ink)
    text(draw, (160, 310), "GPS geofence  ·  selfie punch", F["m24"], theme.muted)
    cx, cy, r = 510, 560, 150
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline=theme.accent, width=6)
    pulse = 18 * abs(math.sin(local * 2.2))
    draw.ellipse((cx - 18 - pulse, cy - 18 - pulse, cx + 18 + pulse, cy + 18 + pulse), fill=theme.brand)
    text(draw, (360, 760), "Inside geofence", F["s28"], theme.accent)
    text(draw, (360, 810), "Punch queued for sync", F["m24"], theme.muted)

    rounded(draw, (960, 220, 1800, 940), 28, mix(theme.surface, (255, 255, 255), 0.06))
    text(draw, (1000, 260), "Leave ledger", F["s28"], theme.ink)
    rows = [("Casual leave", "2.0 days", "Approved"), ("Sick leave", "1.0 day", "Pending"), ("Earned leave", "6.5 days", "Balance")]
    for i, (kind, qty, state) in enumerate(rows):
        y = 340 + i * 160
        rounded(draw, (1000, y, 1760, y + 130), 20, mix(theme.surface, theme.card, 0.08))
        text(draw, (1030, y + 28), kind, F["s28"], theme.ink)
        text(draw, (1030, y + 74), qty, F["m24"], theme.muted)
        text(draw, (1540, y + 48), state, F["m24"], theme.accent)


def draw_shifts_absquare(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_chrome(draw, theme, "Shifts and rosters")
    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    shifts = [
        ("Kiran Shah", ["General", "General", "General", "General", "General", "Off"]),
        ("Nisha Kapoor", ["General", "General", "Night", "Night", "General", "Off"]),
        ("Dev Malhotra", ["Rotating", "Rotating", "General", "General", "General", "Off"]),
        ("Farah Khan", ["General", "Off", "General", "General", "General", "General"]),
    ]
    text(draw, (140, 220), "Week of 12 Jan  ·  fictional roster", F["m24"], theme.muted)
    for i, day in enumerate(days):
        text(draw, (520 + i * 200, 280), day, F["m20"], theme.muted)
    for r, (name, row) in enumerate(shifts):
        y = 340 + r * 140
        appear = ease((local - r * 0.15) / 0.4)
        if appear <= 0:
            continue
        text(draw, (140, y + 36), name, F["s28"], theme.ink)
        for c, label in enumerate(row):
            x = 500 + c * 200
            fill = theme.accent if label != "Off" else mix(theme.surface, theme.ink, 0.12)
            ink = (255, 255, 255) if label != "Off" else theme.muted
            rounded(draw, (x, y, x + 180, y + 96), 18, fill)
            text(draw, (x + 28, y + 32), label, F["m20"], ink)


def draw_payroll(draw: ImageDraw.ImageDraw, theme: Theme, local: float, locked: bool) -> None:
    title = "Payroll lock" if locked else "India payroll"
    draw_chrome(draw, theme, title)
    stages = ["Draft", "Dry-run", "Approved", "Finalized"]
    active = min(3, int(local / 1.1))
    for i, stage in enumerate(stages):
        x = 140 + i * 430
        fill = theme.accent if i <= active else mix(theme.surface, theme.ink, 0.1)
        rounded(draw, (x, 230, x + 390, 310), 20, fill)
        ink = (255, 255, 255) if i <= active else theme.muted
        if theme.name == "KaryaHR" and i <= active:
            ink = (15, 23, 42)
        text(draw, (x + 28, 252), f"{i + 1}  {stage}", F["s28"], ink)

    cards = [
        ("Gross earnings", "₹ 18,40,000"),
        ("EPF + ESI", "₹ 1,62,400"),
        ("PT + LWF + TDS", "₹ 2,11,850"),
        ("Net pay", "₹ 14,65,750"),
    ]
    for i, (label, value) in enumerate(cards):
        x = 140 + (i % 4) * 430
        y = 380
        rounded(draw, (x, y, x + 400, y + 220), 24, mix(theme.surface, theme.card, 0.08))
        text(draw, (x + 28, y + 36), label, F["m24"], theme.muted)
        text(draw, (x + 28, y + 100), value, F["s36"], theme.ink)

    note = "Figures are fictional sample totals for Cedar & Pine Logistics."
    if theme.name == "ABsquareHR":
        note = "Figures are fictional sample totals for the ABsquare demo workspace."
    text(draw, (140, 660), note, F["m24"], theme.muted)
    extras = "Payslips  ·  EPF ECR  ·  Form 24Q  ·  Form 16"
    text(draw, (140, 720), extras, F["s28"], theme.ink)
    if locked:
        text(draw, (140, 800), "Stage-two lock keeps a finalized run from being edited.", F["m24"], theme.muted)
    else:
        text(draw, (140, 800), "A dry-run shows the same statutory lines before disbursement.", F["m24"], theme.muted)


def draw_hiring_karya(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_chrome(draw, theme, "Hiring to exit")
    items = [
        ("Recruitment", "Requisition open  ·  4 candidates in interview"),
        ("Onboarding", "Pre-joiner KYC for Meera Iyer"),
        ("Expenses", "Travel claim awaiting finance review"),
        ("Exit", "Clearance checklist and F&F draft"),
    ]
    for i, (title_, body) in enumerate(items):
        y = 230 + i * 170
        appear = ease((local - i * 0.16) / 0.4)
        if appear <= 0:
            continue
        rounded(draw, (140, y, 1780, y + 146), 24, mix(theme.surface, theme.card, 0.08))
        draw.rectangle((140, y, 156, y + 146), fill=theme.accent if i % 2 == 0 else theme.brand)
        text(draw, (190, y + 32), title_, F["s36"], theme.ink)
        text(draw, (190, y + 86), body, F["m24"], theme.muted)


def draw_talent_absquare(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_chrome(draw, theme, "Talent pipeline")
    columns = [
        ("Applied", ["Ira Bose", "Nikhil Rao"]),
        ("Interview", ["Pooja Menon"]),
        ("Offer", ["Kabir Das"]),
        ("Hired", ["Anika Verma"]),
    ]
    for i, (col, names) in enumerate(columns):
        x = 130 + i * 440
        rounded(draw, (x, 230, x + 410, 920), 24, mix(theme.surface, theme.card, 0.06))
        text(draw, (x + 28, 258), col, F["s28"], theme.ink)
        for j, name in enumerate(names):
            y = 340 + j * 150
            appear = ease((local - (i + j) * 0.12) / 0.4)
            if appear <= 0:
                continue
            rounded(draw, (x + 24, y, x + 386, y + 120), 18, mix(theme.surface, theme.accent, 0.18))
            text(draw, (x + 48, y + 28), name, F["s28"], theme.ink)
            text(draw, (x + 48, y + 70), "Fictional candidate", F["r22"], theme.muted)


def draw_cta(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    a = ease(local / 0.7)
    text(draw, (160, 340), theme.scenes[-1][1], F["b72"], theme.ink)
    text(draw, (160, 450), "Talk with Spekka Technologies about a walkthrough.", F["s36"], theme.muted)
    rounded(draw, (160, 560, 160 + int(lerp(240, 520, a)), 650), 40, theme.accent)
    label_ink = (255, 255, 255) if theme.name == "ABsquareHR" else (15, 23, 42)
    if a > 0.55:
        text(draw, (200, 584), "Request Demo", F["s28"], label_ink)
    text(draw, (160, 860), theme.scenes[-1][2], F["m24"], theme.muted)


def render_frame(theme: Theme, t: float) -> Image.Image:
    img = Image.new("RGB", (W, H), theme.bg)
    paint_bg(img, theme, t)
    draw = ImageDraw.Draw(img)
    idx, local, _, _caption = scene_at(theme, t)
    if idx == 0:
        draw_title(draw, theme, local)
    elif idx == 1:
        draw_people(draw, theme, local)
    elif idx == 2:
        if theme.name == "KaryaHR":
            draw_attendance_karya(draw, theme, local)
        else:
            draw_shifts_absquare(draw, theme, local)
    elif idx == 3:
        draw_payroll(draw, theme, local, locked=theme.name == "ABsquareHR")
    elif idx == 4:
        if theme.name == "KaryaHR":
            draw_hiring_karya(draw, theme, local)
        else:
            draw_talent_absquare(draw, theme, local)
    else:
        draw_cta(draw, theme, local)

    return img


def write_vtt(theme: Theme, path: Path, duration: float) -> None:
    lines = ["WEBVTT", ""]
    for i, (start, title, caption) in enumerate(theme.scenes):
        end = theme.scenes[i + 1][0] if i + 1 < len(theme.scenes) else duration
        lines.append(str(i + 1))
        lines.append(f"{fmt(start)} --> {fmt(end)}")
        lines.append(f"{title}. {caption}")
        lines.append("")
    path.write_text("\n".join(lines), encoding="utf-8")


def fmt(seconds: float) -> str:
    ms = int(round(seconds * 1000))
    h, rem = divmod(ms, 3_600_000)
    m, rem = divmod(rem, 60_000)
    s, milli = divmod(rem, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{milli:03d}"


def encode(theme: Theme, slug: str, duration: float = 30.0) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    tmp = Path(tempfile.mkdtemp(prefix=f"{slug}-frames-"))
    try:
        frames = int(duration * FPS)
        poster_at = int(6.0 * FPS)
        for i in range(frames):
            frame = render_frame(theme, i / FPS)
            frame.save(tmp / f"frame-{i:04d}.png", optimize=True)
            if i == poster_at:
                frame.save(OUT / f"{slug}-poster.jpg", quality=86, optimize=True)
        mp4 = OUT / f"{slug}.mp4"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-framerate",
                str(FPS),
                "-i",
                str(tmp / "frame-%04d.png"),
                "-c:v",
                "libx264",
                "-pix_fmt",
                "yuv420p",
                "-profile:v",
                "high",
                "-crf",
                "28",
                "-preset",
                "medium",
                "-movflags",
                "+faststart",
                "-an",
                str(mp4),
            ],
            check=True,
        )
        write_vtt(theme, OUT / f"{slug}.vtt", duration)
        print(f"wrote {mp4} ({mp4.stat().st_size} bytes)")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def main() -> None:
    encode(KARYA, "karyahr")
    encode(ABSQUARE, "absquarehr")


if __name__ == "__main__":
    main()
