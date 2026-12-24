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
DURATION = 64.0

FONT_REG = "/usr/share/fonts/truetype/macos/Inter-Regular.ttf"
FONT_MED = "/usr/share/fonts/truetype/macos/Inter-Medium.ttf"
FONT_SEM = "/usr/share/fonts/truetype/macos/Inter-SemiBold.ttf"
FONT_BLD = "/usr/share/fonts/truetype/macos/Inter-Bold.ttf"


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


F = {
    "r18": font(FONT_REG, 18),
    "r22": font(FONT_REG, 22),
    "m20": font(FONT_MED, 20),
    "m24": font(FONT_MED, 24),
    "m28": font(FONT_MED, 28),
    "s28": font(FONT_SEM, 28),
    "s36": font(FONT_SEM, 36),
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
    demo_org: str
    people: list[tuple[str, str, str]]
    scenes: list[tuple[float, str, str]]
    music: tuple[int, int, int]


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
    demo_org="Cedar & Pine Logistics",
    people=[
        ("Leela Nair", "People Operations", "Bengaluru"),
        ("Arjun Patel", "Warehouse Lead", "Pune"),
        ("Sana Qureshi", "Finance Partner", "Hyderabad"),
        ("Rohit Sen", "Shift Supervisor", "Kolkata"),
    ],
    scenes=[
        (0.0, "KaryaHR", "HRMS and India payroll for growing companies"),
        (6.0, "Org chart", "Reporting lines from fictional Cedar and Pine records"),
        (14.0, "Duty-window attendance", "Punches attach to the assigned shift window"),
        (24.0, "Breaks", "Start and end breaks inside the duty window"),
        (32.0, "Leave inbox", "Leave requests wait for an approver decision"),
        (42.0, "India payroll", "Dry-run statutory deductions, then lock the run"),
        (54.0, "Request a KaryaHR demo", "spekkatech.com/contact?product=karyahr"),
    ],
    music=(196, 247, 294),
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
    demo_org="ABsquare demo workspace",
    people=[
        ("Kiran Shah", "HR Business Partner", "Mumbai"),
        ("Nisha Kapoor", "Payroll Analyst", "Noida"),
        ("Dev Malhotra", "Engineering Manager", "Pune"),
        ("Farah Khan", "Talent Partner", "Bengaluru"),
    ],
    scenes=[
        (0.0, "ABsquareHR", "People operations for ABsquare Solutions"),
        (6.0, "ABsquare workspace", "Fictional demo records, not live employee data"),
        (14.0, "Shifts and rosters", "Fixed, night, and rotational schedules"),
        (24.0, "Production SOW", "Assigned statements of work and earned hours"),
        (36.0, "Payroll lock", "Review a dry-run, then approve and finalize"),
        (46.0, "Talent pipeline", "Requisitions, interviews, and offer letters"),
        (54.0, "Request an ABsquareHR demo", "spekkatech.com/contact?product=absquarehr"),
    ],
    music=(174, 220, 261),
)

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
    od.ellipse((1180, -80, 1980, 620), fill=theme.accent + (48,))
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


def scene_at(theme: Theme, t: float) -> tuple[int, float, str, str]:
    idx = 0
    for i, (start, _, _) in enumerate(theme.scenes):
        if t >= start:
            idx = i
    start, title, caption = theme.scenes[idx]
    return idx, t - start, title, caption


def draw_chrome(draw: ImageDraw.ImageDraw, theme: Theme, title: str) -> None:
    rounded(draw, (80, 70, 1840, 1010), 36, theme.surface, outline=mix(theme.surface, theme.ink, 0.12), width=2)
    text(draw, (120, 100), theme.name, F["s36"], theme.ink)
    text(draw, (120, 150), title, F["m24"], theme.muted)
    pill = theme.accent if theme.name == "ABsquareHR" else theme.brand
    rounded(draw, (1540, 108, 1788, 156), 24, pill)
    label_ink = (255, 255, 255) if theme.name == "ABsquareHR" else (15, 23, 42)
    text(draw, (1570, 118), "Fictional demo", F["m20"], label_ink)


def draw_title(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    a = ease(local / 0.8)
    y = int(lerp(430, 390, a))
    text(draw, (160, y), theme.name, F["b92"], theme.ink)
    text(draw, (160, y + 120), theme.scenes[0][2], F["s36"], theme.muted)
    draw.rectangle((160, y + 190, 160 + int(lerp(0, 280, a)), y + 198), fill=theme.accent)
    text(draw, (160, 860), "Marketing preview  ·  sample data only", F["m24"], theme.muted)


def draw_people(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_chrome(draw, theme, theme.demo_org)
    for i, (name, role, city) in enumerate(theme.people):
        appear = ease((local - i * 0.18) / 0.45)
        if appear <= 0:
            continue
        y = 230 + i * 170
        rounded(draw, (120, y, 1800, y + 146), 22, mix(theme.surface, theme.card, 0.08))
        text(draw, (160, y + 32), name, F["s28"], theme.ink)
        text(draw, (160, y + 82), "EMP-10" + str(i + 21), F["r18"], theme.muted)
        text(draw, (700, y + 52), role, F["m24"], theme.ink)
        text(draw, (1180, y + 52), city, F["m24"], theme.ink)
        rounded(draw, (1540, y + 48, 1700, y + 96), 18, theme.accent)
        active_ink = (255, 255, 255) if theme.name == "ABsquareHR" else (15, 23, 42)
        text(draw, (1564, y + 58), "Active", F["m20"], active_ink)


def draw_org_chart(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_chrome(draw, theme, "Org chart")
    nodes = [
        (760, 230, "Leela Nair", "People Operations"),
        (280, 520, "Arjun Patel", "Warehouse Lead"),
        (760, 520, "Sana Qureshi", "Finance Partner"),
        (1240, 520, "Rohit Sen", "Shift Supervisor"),
        (280, 780, "Meera Iyer", "Picker"),
        (1240, 780, "Kabir Das", "Loader"),
    ]
    links = [(0, 1), (0, 2), (0, 3), (1, 4), (3, 5)]
    for a, b in links:
        x1, y1 = nodes[a][0] + 200, nodes[a][1] + 110
        x2, y2 = nodes[b][0] + 200, nodes[b][1]
        draw.line((x1, y1, x2, y2), fill=theme.accent, width=4)
    for i, (x, y, name, role) in enumerate(nodes):
        if ease((local - i * 0.12) / 0.4) <= 0:
            continue
        rounded(draw, (x, y, x + 400, y + 110), 20, mix(theme.surface, theme.card, 0.1))
        text(draw, (x + 24, y + 22), name, F["s28"], theme.ink)
        text(draw, (x + 24, y + 64), role, F["m20"], theme.muted)


def draw_duty_window(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_chrome(draw, theme, "Duty-window attendance")
    rounded(draw, (140, 230, 1780, 430), 24, mix(theme.surface, theme.card, 0.08))
    text(draw, (180, 270), "Leela Nair  ·  Night shift 22:00–06:00", F["s36"], theme.ink)
    text(draw, (180, 340), "Duty window opens 20:00 and closes 10:00 the next morning.", F["m24"], theme.muted)
    hours = ["20:00", "22:00", "00:00", "06:00", "10:00"]
    for i, label in enumerate(hours):
        x = 180 + i * 310
        fill = theme.accent if i in (1, 2, 3) else mix(theme.surface, theme.ink, 0.12)
        rounded(draw, (x, 500, x + 260, 620), 18, fill)
        ink = (15, 23, 42) if i in (1, 2, 3) else theme.muted
        text(draw, (x + 70, 540), label, F["s28"], ink)
    punch = "Punch In recorded inside the duty window" if local > 1.2 else "Waiting for punch"
    text(draw, (180, 700), punch, F["s36"], theme.ink)
    text(draw, (180, 770), "GPS geofence  ·  selfie capture  ·  fictional Bengaluru branch", F["m24"], theme.muted)
    text(draw, (180, 850), "A punch after midnight stays on the overnight duty date.", F["m24"], theme.muted)


def draw_breaks(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_chrome(draw, theme, "Breaks")
    rows = [
        ("Leela Nair", "Tea break", "12 min", "Closed"),
        ("Arjun Patel", "Meal break", "28 min", "In progress" if local < 3 else "Closed"),
        ("Rohit Sen", "Short break", "8 min", "Closed"),
    ]
    for i, (name, kind, duration, state) in enumerate(rows):
        y = 240 + i * 200
        rounded(draw, (140, y, 1780, y + 170), 24, mix(theme.surface, theme.card, 0.08))
        text(draw, (180, y + 36), name, F["s36"], theme.ink)
        text(draw, (180, y + 96), kind, F["m24"], theme.muted)
        text(draw, (900, y + 64), duration, F["s28"], theme.ink)
        text(draw, (1400, y + 64), state, F["s28"], theme.accent)
    text(draw, (180, 880), "An open break closes when the duty window ends.", F["m24"], theme.muted)


def draw_leave_inbox(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_chrome(draw, theme, "Leave inbox")
    items = [
        ("Sana Qureshi", "Casual leave  ·  2 days", "Pending"),
        ("Arjun Patel", "Sick leave  ·  1 day", "Approved" if local > 2.4 else "Pending"),
        ("Rohit Sen", "Earned leave  ·  3 days", "Pending"),
    ]
    rounded(draw, (140, 220, 520, 920), 24, mix(theme.surface, theme.card, 0.06))
    text(draw, (180, 260), "Inbox", F["s36"], theme.ink)
    text(draw, (180, 330), "Leave", F["m24"], theme.accent)
    text(draw, (180, 390), "Attendance", F["m24"], theme.muted)
    text(draw, (180, 450), "On duty", F["m24"], theme.muted)
    for i, (name, detail, state) in enumerate(items):
        y = 220 + i * 230
        rounded(draw, (560, y, 1780, y + 200), 24, mix(theme.surface, theme.card, 0.08))
        text(draw, (600, y + 40), name, F["s36"], theme.ink)
        text(draw, (600, y + 110), detail, F["m24"], theme.muted)
        text(draw, (1480, y + 80), state, F["s28"], theme.accent)


def draw_payroll(draw: ImageDraw.ImageDraw, theme: Theme, local: float, locked: bool) -> None:
    draw_chrome(draw, theme, "Payroll lock" if locked else "India payroll")
    stages = ["Draft", "Dry-run", "Approved", "Finalized"]
    active = min(3, int(local / 2.2))
    for i, stage in enumerate(stages):
        x = 140 + i * 430
        fill = theme.accent if i <= active else mix(theme.surface, theme.ink, 0.1)
        rounded(draw, (x, 230, x + 390, 310), 20, fill)
        ink = (255, 255, 255) if theme.name == "ABsquareHR" and i <= active else ((15, 23, 42) if i <= active else theme.muted)
        text(draw, (x + 28, 252), f"{i + 1}  {stage}", F["s28"], ink)
    cards = [
        ("Gross earnings", "₹ 18,40,000"),
        ("EPF + ESI", "₹ 1,62,400"),
        ("PT + LWF + TDS", "₹ 2,11,850"),
        ("Net pay", "₹ 14,65,750"),
    ]
    for i, (label, value) in enumerate(cards):
        x = 140 + i * 430
        rounded(draw, (x, 380, x + 400, 600), 24, mix(theme.surface, theme.card, 0.08))
        text(draw, (x + 28, 416), label, F["m24"], theme.muted)
        text(draw, (x + 28, 480), value, F["s36"], theme.ink)
    note = (
        "Figures are fictional sample totals for the ABsquare demo workspace."
        if theme.name == "ABsquareHR"
        else "Figures are fictional sample totals for Cedar & Pine Logistics."
    )
    text(draw, (140, 660), note, F["m24"], theme.muted)
    text(draw, (140, 730), "Payslips  ·  EPF ECR  ·  Form 24Q  ·  Form 16", F["s28"], theme.ink)
    if locked and active >= 3:
        footer = "Stage-two lock keeps a finalized run from being edited."
    elif locked and active >= 2:
        footer = "Approval holds the run before disbursement."
    else:
        footer = "A dry-run shows the same statutory lines before disbursement."
    text(draw, (140, 810), footer, F["m24"], theme.muted)


def draw_shifts(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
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
        if ease((local - r * 0.15) / 0.4) <= 0:
            continue
        text(draw, (140, y + 36), name, F["s28"], theme.ink)
        for c, label in enumerate(row):
            x = 500 + c * 200
            fill = theme.accent if label != "Off" else mix(theme.surface, theme.ink, 0.12)
            ink = (255, 255, 255) if label != "Off" else theme.muted
            rounded(draw, (x, y, x + 180, y + 96), 18, fill)
            text(draw, (x + 28, y + 32), label, F["m20"], ink)


def draw_production(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
    draw_chrome(draw, theme, "Production SOW")
    text(draw, (140, 220), "PHI-free daily sheet  ·  fictional quantities only", F["m24"], theme.muted)
    rows = [
        ("Patient Demographics / Registration", "42 accounts", "126 earned min"),
        ("Charge Entry", "30 claims", "120 earned min"),
        ("Payment Posting (ERA / EOB)", "25 line items", "60 earned min"),
    ]
    for i, (sow, qty, earned) in enumerate(rows):
        y = 290 + i * 180
        if ease((local - i * 0.2) / 0.45) <= 0:
            continue
        rounded(draw, (140, y, 1780, y + 150), 22, mix(theme.surface, theme.card, 0.08))
        text(draw, (180, y + 32), sow, F["s28"], theme.ink)
        text(draw, (180, y + 86), qty, F["m24"], theme.muted)
        text(draw, (1280, y + 56), earned, F["s28"], theme.accent)
    text(draw, (140, 860), "Remarks reject Social Security number patterns. No patient records are shown.", F["m24"], theme.muted)


def draw_talent(draw: ImageDraw.ImageDraw, theme: Theme, local: float) -> None:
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
            if ease((local - (i + j) * 0.12) / 0.4) <= 0:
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
    idx, local, title, _caption = scene_at(theme, t)
    if theme.name == "KaryaHR":
        scenes = [
            lambda: draw_title(draw, theme, local),
            lambda: draw_org_chart(draw, theme, local),
            lambda: draw_duty_window(draw, theme, local),
            lambda: draw_breaks(draw, theme, local),
            lambda: draw_leave_inbox(draw, theme, local),
            lambda: draw_payroll(draw, theme, local, locked=False),
            lambda: draw_cta(draw, theme, local),
        ]
    else:
        scenes = [
            lambda: draw_title(draw, theme, local),
            lambda: draw_people(draw, theme, local),
            lambda: draw_shifts(draw, theme, local),
            lambda: draw_production(draw, theme, local),
            lambda: draw_payroll(draw, theme, local, locked=True),
            lambda: draw_talent(draw, theme, local),
            lambda: draw_cta(draw, theme, local),
        ]
    scenes[idx]()
    return img


def write_vtt(theme: Theme, path: Path) -> None:
    lines = ["WEBVTT", ""]
    for i, (start, title, caption) in enumerate(theme.scenes):
        end = theme.scenes[i + 1][0] if i + 1 < len(theme.scenes) else DURATION
        lines += [str(i + 1), f"{fmt(start)} --> {fmt(end)}", f"{title}. {caption}", ""]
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
            f"sine=frequency={f1}:sample_rate=44100:duration={DURATION}",
            "-f",
            "lavfi",
            "-i",
            f"sine=frequency={f2}:sample_rate=44100:duration={DURATION}",
            "-f",
            "lavfi",
            "-i",
            f"sine=frequency={f3}:sample_rate=44100:duration={DURATION}",
            "-filter_complex",
            f"[0][1][2]amix=inputs=3:normalize=0,volume=0.045,afade=t=in:st=0:d=1.6,afade=t=out:st={DURATION - 2.2}:d=2.2",
            str(path),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def encode(theme: Theme, slug: str) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    frames = int(DURATION * FPS)
    poster_at = int(8.0 * FPS)
    silent_fd, silent_name = tempfile.mkstemp(suffix=".mp4")
    bed_fd, bed_name = tempfile.mkstemp(suffix=".wav")
    import os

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
