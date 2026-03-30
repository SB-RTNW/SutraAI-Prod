"""
Sutra - The Global Life Navigator
Streamlit demo app with RTNW brand theme
"""
import os
import base64
import json
import streamlit as st
from PIL import Image
import io
import datetime

st.set_page_config(
    page_title="Sutra - The Global Life Navigator",
    page_icon="🧵",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# RTNW Color Theme
st.markdown("""
<style>
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap');

    :root {
        --navy:        #0A1628;
        --navy-mid:    #112240;
        --teal:        #00B4D8;
        --teal-light:  #90E0EF;
        --teal-glow:   rgba(0,180,216,0.15);
        --amber:       #F4A261;
        --amber-light: #FFCBA4;
        --white:       #F0F8FF;
        --card-bg:     rgba(17,34,64,0.85);
        --border:      rgba(0,180,216,0.2);
        --text-soft:   rgba(240,248,255,0.6);
    }

    .stApp {
        background: linear-gradient(135deg, #0A1628 0%, #0D1F3C 50%, #0A2040 100%);
        font-family: 'Inter', sans-serif;
        color: var(--white);
    }

    #MainMenu, footer, header { visibility: hidden; }
    .block-container { padding: 2rem 3rem; max-width: 1100px; }

    h1, h2, h3 { font-family: 'Cormorant Garamond', serif; color: var(--white); }

    .sutra-hero {
        text-align: center;
        padding: 2.5rem 0 1.5rem;
        border-bottom: 1px solid var(--border);
        margin-bottom: 2rem;
    }
    .sutra-logo {
        font-family: 'Cormorant Garamond', serif;
        font-size: 3.2rem;
        font-weight: 300;
        color: var(--white);
        letter-spacing: 0.18em;
        margin: 0;
    }
    .sutra-tagline {
        font-size: 0.8rem;
        color: var(--teal);
        letter-spacing: 0.3em;
        text-transform: uppercase;
        margin-top: 0.3rem;
    }
    .sutra-divider {
        width: 60px;
        height: 2px;
        background: linear-gradient(90deg, transparent, var(--teal), transparent);
        margin: 0.8rem auto 0;
    }

    .step-indicator {
        display: flex;
        justify-content: center;
        gap: 0.5rem;
        margin-bottom: 1.8rem;
    }
    .step-dot {
        width: 8px; height: 8px;
        border-radius: 50%;
        background: rgba(0,180,216,0.2);
        display: inline-block;
        transition: all 0.3s;
    }
    .step-dot.active { background: var(--teal); box-shadow: 0 0 8px var(--teal); }
    .step-dot.done   { background: var(--teal-light); }

    .sutra-card {
        background: var(--card-bg);
        border: 1px solid var(--border);
        border-radius: 16px;
        padding: 1.8rem;
        margin-bottom: 1.2rem;
        backdrop-filter: blur(12px);
    }

    .sutra-card-label {
        font-size: 0.7rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--teal);
        margin-bottom: 0.8rem;
    }

    .sutradhar-msg {
        background: rgba(0,180,216,0.08);
        border: 1px solid var(--border);
        border-left: 3px solid var(--teal);
        border-radius: 0 12px 12px 0;
        padding: 1.1rem 1.4rem;
        margin-bottom: 1.5rem;
        color: var(--white);
        line-height: 1.75;
        font-size: 0.95rem;
    }

    .reading-observation {
        background: rgba(0,180,216,0.07);
        border-left: 3px solid var(--teal);
        padding: 1.2rem 1.5rem;
        border-radius: 0 12px 12px 0;
        margin-bottom: 1rem;
        color: var(--white);
        line-height: 1.8;
        font-style: italic;
    }
    .reading-caution {
        background: rgba(244,162,97,0.1);
        border-left: 3px solid var(--amber);
        padding: 1.2rem 1.5rem;
        border-radius: 0 12px 12px 0;
        margin-bottom: 1rem;
        color: var(--white);
        line-height: 1.8;
    }
    .reading-reset {
        background: rgba(144,224,239,0.08);
        border-left: 3px solid var(--teal-light);
        padding: 1.2rem 1.5rem;
        border-radius: 0 12px 12px 0;
        margin-bottom: 1rem;
        color: var(--white);
        line-height: 1.8;
    }

    .antidote-tier {
        background: rgba(10,22,40,0.6);
        border-radius: 12px;
        padding: 1.2rem 1.5rem;
        margin-bottom: 0.8rem;
        border: 1px solid var(--border);
    }
    .antidote-tier-title {
        font-size: 0.68rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--teal);
        margin-bottom: 0.4rem;
    }
    .antidote-action {
        font-family: 'Cormorant Garamond', serif;
        font-size: 1.1rem;
        color: var(--white);
        line-height: 1.5;
    }
    .antidote-why  { font-size: 0.82rem; color: var(--text-soft); margin-top: 0.3rem; }
    .antidote-time { font-size: 0.72rem; color: var(--teal); margin-top: 0.2rem; font-weight: 500; }

    .guna-bar {
        height: 7px;
        border-radius: 4px;
        margin-bottom: 0.5rem;
        background: rgba(0,180,216,0.12);
        overflow: hidden;
    }
    .guna-fill { height: 100%; border-radius: 4px; }

    .palm-line {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        padding: 0.6rem 0;
        border-bottom: 1px solid rgba(0,180,216,0.1);
    }
    .palm-line-name {
        font-size: 0.72rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--teal-light);
        width: 90px;
        flex-shrink: 0;
        padding-top: 0.1rem;
    }
    .palm-line-quality {
        font-size: 0.68rem;
        padding: 0.2rem 0.6rem;
        border-radius: 10px;
        flex-shrink: 0;
        margin: 0 0.8rem;
    }
    .quality-strong   { background: rgba(0,180,216,0.2);   color: var(--teal-light); }
    .quality-moderate { background: rgba(244,162,97,0.2);  color: var(--amber-light); }
    .quality-faint    { background: rgba(144,224,239,0.12); color: var(--text-soft); }
    .quality-absent   { background: rgba(255,255,255,0.06); color: var(--text-soft); }

    .mantra-box {
        text-align: center;
        padding: 1.5rem;
        background: linear-gradient(135deg, rgba(0,180,216,0.15), rgba(0,180,216,0.05));
        border: 1px solid var(--border);
        border-radius: 16px;
        color: var(--teal-light);
        font-family: 'Cormorant Garamond', serif;
        font-size: 1.3rem;
        font-style: italic;
        letter-spacing: 0.05em;
        margin-top: 1.5rem;
        box-shadow: 0 0 30px rgba(0,180,216,0.1);
    }

    .stButton > button {
        background: linear-gradient(135deg, #00B4D8, #0077B6) !important;
        color: white !important;
        border: none !important;
        border-radius: 10px !important;
        padding: 0.65rem 2rem !important;
        font-family: 'Inter', sans-serif !important;
        font-size: 0.88rem !important;
        letter-spacing: 0.05em !important;
        transition: all 0.2s !important;
        box-shadow: 0 4px 15px rgba(0,180,216,0.25) !important;
    }
    .stButton > button:hover {
        background: linear-gradient(135deg, #F4A261, #E76F51) !important;
        box-shadow: 0 4px 20px rgba(244,162,97,0.35) !important;
        transform: translateY(-1px) !important;
    }
    .stButton > button:disabled {
        background: rgba(255,255,255,0.1) !important;
        box-shadow: none !important;
        transform: none !important;
    }

    .upload-label {
        font-size: 0.72rem;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        color: var(--teal);
        margin-bottom: 0.4rem;
    }

    .stProgress > div > div {
        background: linear-gradient(90deg, var(--teal), var(--teal-light)) !important;
    }

    .stTextInput > div > div > input {
        background: rgba(17,34,64,0.8) !important;
        border: 1px solid var(--border) !important;
        border-radius: 10px !important;
        color: var(--white) !important;
    }

    .stSlider > div > div > div { background: var(--teal) !important; }

    .chat-bubble-user {
        background: rgba(0,180,216,0.15);
        border: 1px solid var(--border);
        border-radius: 16px 16px 4px 16px;
        padding: 0.9rem 1.2rem;
        margin-bottom: 0.8rem;
        color: var(--white);
        line-height: 1.65;
        font-size: 0.92rem;
        max-width: 80%;
        margin-left: auto;
    }
    .chat-bubble-sutra {
        background: rgba(17,34,64,0.9);
        border: 1px solid var(--border);
        border-radius: 16px 16px 16px 4px;
        padding: 0.9rem 1.2rem;
        margin-bottom: 0.8rem;
        color: var(--white);
        line-height: 1.75;
        font-size: 0.92rem;
        max-width: 85%;
    }
    .chat-avatar { font-size: 0.65rem; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 0.3rem; }
    .chat-avatar-sutra { color: var(--teal); }
    .chat-avatar-user  { color: var(--text-soft); text-align: right; }

    .stTextArea textarea {
        background: rgba(17,34,64,0.8) !important;
        border: 1px solid var(--border) !important;
        border-radius: 12px !important;
        color: var(--white) !important;
        font-size: 0.9rem !important;
    }
</style>
""", unsafe_allow_html=True)


def image_to_base64(image_bytes: bytes) -> str:
    return base64.b64encode(image_bytes).decode("utf-8")


def render_hero():
    st.markdown("""
    <div class="sutra-hero">
        <p class="sutra-logo">🧵 SUTRA</p>
        <p class="sutra-tagline">The Global Life Navigator</p>
        <div class="sutra-divider"></div>
    </div>
    """, unsafe_allow_html=True)


def render_step_dots(current: int, total: int = 5):
    dots = ""
    for i in range(1, total + 1):
        if i < current:
            dots += '<span class="step-dot done"></span>'
        elif i == current:
            dots += '<span class="step-dot active"></span>'
        else:
            dots += '<span class="step-dot"></span>'
    st.markdown(f'<div class="step-indicator">{dots}</div>', unsafe_allow_html=True)


def init_session():
    defaults = {
        "step":         1,
        "dominant_b64": None,
        "dob":          None,
        "tob":          None,
        "city":         None,
        "sentiment":    [3, 3, 3],
        "result":       None,
        "running":      False,
        "demo_mode":    False,
        "chat_history": [],
    }
    for k, v in defaults.items():
        if k not in st.session_state:
            st.session_state[k] = v


def render_sidebar():
    with st.sidebar:
        st.markdown("""
        <div style="font-family:'Cormorant Garamond',serif; font-size:1.3rem;
                    color:#90E0EF; margin-bottom:0.5rem;">🧵 Sutra Controls</div>
        """, unsafe_allow_html=True)

        demo = st.toggle(
            "Demo Mode",
            value=st.session_state.demo_mode,
            help="Skip onboarding with a pre-built reading. Perfect for investor pitches."
        )
        if demo != st.session_state.demo_mode:
            st.session_state.demo_mode  = demo
            st.session_state.result     = None
            st.session_state.chat_history = []
            st.session_state.step       = 5 if demo else 1
            st.rerun()

        if st.session_state.demo_mode:
            st.success("Demo Mode active")
            st.caption("Pre-loaded: Alex Chen · Singapore · Founder")

        st.divider()
        st.caption("Sutra v1.0 · Prototype Build")


# Step 1: Welcome

def step_welcome():
    render_hero()
    render_step_dots(1)

    st.markdown("""
    <div class="sutradhar-msg">
        Welcome. I am Sutradhar, your life navigation companion. In the next few minutes
        I will read your palm, map your current life season, and tune into your energy state —
        then weave all three into a single, clear map of where you are and how to move forward.
    </div>
    """, unsafe_allow_html=True)

    col1, col2, col3 = st.columns([1, 2, 1])
    with col2:
        st.markdown("""
        <div class="sutra-card" style="text-align:center;">
            <div class="sutra-card-label">What Sutra reads</div>
            <div style="display:flex; justify-content:space-around; padding:1rem 0;">
                <div style="text-align:center;">
                    <div style="font-size:1.8rem; margin-bottom:0.5rem;">✋</div>
                    <div style="font-family:'Cormorant Garamond',serif; font-size:1rem; color:#F0F8FF;">Read Your Hand</div>
                    <div style="font-size:0.72rem; color:rgba(240,248,255,0.45); margin-top:0.2rem;">Your strengths and character</div>
                </div>
                <div style="text-align:center;">
                    <div style="font-size:1.8rem; margin-bottom:0.5rem;">🌿</div>
                    <div style="font-family:'Cormorant Garamond',serif; font-size:1rem; color:#F0F8FF;">Read the Stars</div>
                    <div style="font-size:0.72rem; color:rgba(240,248,255,0.45); margin-top:0.2rem;">Your planetary timing</div>
                </div>
                <div style="text-align:center;">
                    <div style="font-size:1.8rem; margin-bottom:0.5rem;">🔺</div>
                    <div style="font-family:'Cormorant Garamond',serif; font-size:1rem; color:#F0F8FF;">Check Your Energy</div>
                    <div style="font-size:0.72rem; color:rgba(240,248,255,0.45); margin-top:0.2rem;">Where your focus is right now</div>
                </div>
            </div>
        </div>
        """, unsafe_allow_html=True)

        if st.button("Begin my reading", use_container_width=True):
            st.session_state.step = 2
            st.rerun()


# Step 2: Palm Capture

def step_palms():
    render_hero()
    render_step_dots(2)

    st.markdown("""
    <div style="font-family:'Cormorant Garamond',serif; font-size:1.8rem;
                color:#F0F8FF; margin-bottom:0.2rem;">✋ Read Your Hand</div>
    <div class="sutra-card-label" style="margin-bottom:1.2rem;">Step 2 of 5 · Kiro Palm Analysis</div>
    """, unsafe_allow_html=True)

    st.markdown("""
    <div class="sutradhar-msg">
        Your dominant hand reveals who you have become through your choices and lived experience.
        Use the camera below for the sharpest read, or upload an existing photo.
        Hold your palm open, face-up, in natural light with fingers gently relaxed.
    </div>
    """, unsafe_allow_html=True)

    tab1, tab2 = st.tabs(["📷  Use Camera", "🖼️  Upload Photo"])

    with tab1:
        camera_photo = st.camera_input(
            "Position your dominant palm in the frame",
            key="camera_dominant"
        )
        if camera_photo:
            img_bytes = camera_photo.read()
            st.session_state.dominant_b64 = image_to_base64(img_bytes)
            st.success("Photo captured successfully")

    with tab2:
        upload_photo = st.file_uploader(
            "Upload a photo of your dominant hand",
            type=["jpg", "jpeg", "png"],
            key="upload_dominant",
            label_visibility="collapsed"
        )
        if upload_photo:
            img_bytes = upload_photo.read()
            st.session_state.dominant_b64 = image_to_base64(img_bytes)
            st.image(img_bytes, caption="Palm uploaded", use_container_width=True)

    if st.session_state.dominant_b64:
        st.markdown("""
        <div style="font-size:0.78rem; color:#00B4D8; text-align:center; margin-top:0.5rem;">
            Palm image ready
        </div>
        """, unsafe_allow_html=True)

    st.markdown("<div style='margin-top:0.5rem;'></div>", unsafe_allow_html=True)

    col_back, col_next = st.columns(2)
    with col_back:
        if st.button("Back", use_container_width=True):
            st.session_state.step = 1
            st.rerun()
    with col_next:
        has_photo = st.session_state.dominant_b64 is not None
        if st.button(
            "Continue" if has_photo else "Capture your palm to continue",
            disabled=not has_photo,
            use_container_width=True
        ):
            st.session_state.step = 3
            st.rerun()


# Step 3: Birth Timeline

def step_birth():
    render_hero()
    render_step_dots(3)

    st.markdown("""
    <div style="font-family:'Cormorant Garamond',serif; font-size:1.8rem;
                color:#F0F8FF; margin-bottom:0.2rem;">🌿 Your Birth Timeline</div>
    <div class="sutra-card-label" style="margin-bottom:1.2rem;">Step 3 of 5 · Life Season Mapping</div>
    """, unsafe_allow_html=True)

    st.markdown("""
    <div class="sutradhar-msg">
        Your exact position in time and space at birth creates a unique planetary signature.
        Sutra maps current planetary movements against this signature to identify the Life Season you are in right now.
    </div>
    """, unsafe_allow_html=True)

    col1, col2 = st.columns(2)

    with col1:
        st.markdown('<div class="upload-label">Date of Birth</div>', unsafe_allow_html=True)
        dob = st.date_input(
            "Date of birth",
            value=datetime.date(1988, 6, 15),
            min_value=datetime.date(1940, 1, 1),
            max_value=datetime.date(2005, 12, 31),
            label_visibility="collapsed"
        )
        st.session_state.dob = dob.isoformat()

        st.markdown('<div class="upload-label" style="margin-top:1rem;">City of Birth</div>', unsafe_allow_html=True)
        city = st.text_input(
            "City of birth",
            value=st.session_state.city or "Mumbai",
            label_visibility="collapsed",
            placeholder="Mumbai, London, New York..."
        )
        st.session_state.city = city

    with col2:
        st.markdown('<div class="upload-label">Time of Birth <span style="color:rgba(240,248,255,0.3); font-size:0.65rem;">(optional)</span></div>', unsafe_allow_html=True)
        tob = st.time_input(
            "Time of birth",
            value=datetime.time(6, 30),
            label_visibility="collapsed"
        )
        st.session_state.tob = tob.strftime("%H:%M")

        st.markdown("""
        <div style="background:rgba(0,180,216,0.06); border-radius:12px; padding:1rem; margin-top:2.3rem;
                    font-size:0.82rem; color:rgba(240,248,255,0.5); line-height:1.65;
                    border:1px solid rgba(0,180,216,0.12);">
            Adding your birth time increases the precision of your Life Season reading significantly.
            Solar noon is used as a default when time is unknown.
        </div>
        """, unsafe_allow_html=True)

    col_back, col_next = st.columns(2)
    with col_back:
        if st.button("Back", use_container_width=True):
            st.session_state.step = 2
            st.rerun()
    with col_next:
        if st.button("Continue", use_container_width=True):
            st.session_state.step = 4
            st.rerun()


# Step 4: Check Your Energy

def step_flow():
    render_hero()
    render_step_dots(4)

    st.markdown("""
    <div style="font-family:'Cormorant Garamond',serif; font-size:1.8rem;
                color:#F0F8FF; margin-bottom:0.2rem;">⚡ Check Your Energy</div>
    <div class="sutra-card-label" style="margin-bottom:1.2rem;">Step 4 of 5 · Energy Check</div>
    """, unsafe_allow_html=True)

    st.markdown("""
    <div class="sutradhar-msg">
        Three honest questions. There is no right answer — only your truth right now.
        Three quick questions about how you are feeling this week. Your honest answers let me tailor the reading to where you actually are right now — not where you think you should be.
    </div>
    """, unsafe_allow_html=True)

    questions = [
        ("Energy and Vitality",
         "How would you describe your energy levels this past week?",
         ["1  Completely drained", "2  Low and sluggish", "3  Mixed and variable", "4  Fairly energised", "5  Full and alive"]),
        ("Mental Clarity",
         "How sharp and clear does your thinking feel right now?",
         ["1  Foggy and scattered", "2  Hard to focus", "3  Okay, sometimes clear", "4  Mostly clear", "5  Crystal clear"]),
        ("Sense of Direction",
         "How clear are you about what you are moving toward?",
         ["1  Completely lost", "2  Fuzzy and uncertain", "3  Have a rough idea", "4  Fairly clear path", "5  Deeply purposeful"]),
    ]

    scores = []
    for i, (title, question, options) in enumerate(questions):
        st.markdown(f"""
        <div style="font-family:'Cormorant Garamond',serif; font-size:1.1rem;
                    color:#F0F8FF; margin-bottom:0.2rem;">{title}</div>
        <div style="font-size:0.87rem; color:rgba(240,248,255,0.5); margin-bottom:0.5rem;">{question}</div>
        """, unsafe_allow_html=True)

        score = st.select_slider(
            label=title,
            options=[1, 2, 3, 4, 5],
            value=st.session_state.sentiment[i],
            format_func=lambda x, opts=options: opts[x - 1],
            label_visibility="collapsed",
            key=f"q_{i}"
        )
        scores.append(score)
        st.markdown("<div style='margin-bottom:1.2rem;'></div>", unsafe_allow_html=True)

    st.session_state.sentiment = scores

    s1, s2, s3 = scores
    tamas  = max(0, (6 - s1) * 20 + (6 - s2) * 10)
    rajas  = max(0, s1 * 15 + (6 - s2) * 15 + s3 * 10)
    sattva = max(0, s1 * 10 + s2 * 20 + s3 * 15)
    total  = tamas + rajas + sattva or 1
    t_pct  = round(tamas  / total * 100)
    r_pct  = round(rajas  / total * 100)
    s_pct  = round(sattva / total * 100)
    dominant = max([("Low Energy 🌙", t_pct, "🌙"), ("High Drive 🔥", r_pct, "🔥"), ("In the Zone ✨", s_pct, "✨")], key=lambda x: x[1])

    st.markdown(f"""
    <div class="sutra-card" style="margin-top:0.8rem;">
        <div class="sutra-card-label">Your current flow state</div>
        <div style="font-family:'Cormorant Garamond',serif; font-size:1.5rem; color:#F0F8FF; margin-bottom:1rem;">
            {dominant[0]}  {dominant[1]}%
        </div>
        <div style="font-size:0.75rem; color:rgba(240,248,255,0.4); margin-bottom:0.25rem;">Recharging</div>
        <div class="guna-bar"><div class="guna-fill" style="width:{t_pct}%; background:#0077B6;"></div></div>
        <div style="font-size:0.75rem; color:rgba(240,248,255,0.4); margin-bottom:0.25rem;">Driving Hard</div>
        <div class="guna-bar"><div class="guna-fill" style="width:{r_pct}%; background:#00B4D8;"></div></div>
        <div style="font-size:0.75rem; color:rgba(240,248,255,0.4); margin-bottom:0.25rem;">In the Zone</div>
        <div class="guna-bar"><div class="guna-fill" style="width:{s_pct}%; background:#90E0EF;"></div></div>
    </div>
    """, unsafe_allow_html=True)

    col_back, col_next = st.columns(2)
    with col_back:
        if st.button("Back", use_container_width=True):
            st.session_state.step = 3
            st.rerun()
    with col_next:
        if st.button("Generate my reading", use_container_width=True):
            st.session_state.step = 5
            st.rerun()


# Step 5: Reading + Chatbot

def step_reading():
    render_hero()
    render_step_dots(5)

    if st.session_state.demo_mode and not st.session_state.result:
        from tools.demo_data import get_demo_state
        import time
        with st.spinner("Loading demo reading..."):
            time.sleep(1.2)
        st.session_state.result = get_demo_state()
        st.rerun()
        return

    if not st.session_state.result and not st.session_state.running:
        st.session_state.running = True

        from agent.graph import sutradhar
        from agent.state import SutraState

        initial_state: SutraState = {
            "dominant_palm_b64":        st.session_state.dominant_b64,
            "nondominant_palm_b64":     None,
            "date_of_birth":            st.session_state.dob,
            "time_of_birth":            st.session_state.tob,
            "city_of_birth":            st.session_state.city,
            "sentiment_scores":         st.session_state.sentiment,
            "dominant_palm_reading":    None,
            "nondominant_palm_reading": None,
            "growth_delta":             None,
            "birth_lat":                None,
            "birth_lon":                None,
            "planetary_positions":      None,
            "life_season":              None,
            "guna_state":               None,
            "guna_score":               None,
            "reading_narrative":        None,
            "antidote_card":            None,
            "fortune_outlook":          None,
            "current_step":             "start",
            "error":                    None,
            "image_quality_ok":         None,
        }

        step_messages = [
            "Reading your dominant hand...",
            "Tracing your palm story...",
            "Mapping your life season...",
            "Calibrating your flow state...",
            "Weaving your reading...",
            "Preparing your Antidote Card...",
        ]

        progress_bar = st.progress(0.05)
        status_text  = st.empty()
        final_result = initial_state
        step_count   = 0

        for chunk in sutradhar.stream(initial_state):
            for _, node_output in chunk.items():
                final_result = {**final_result, **node_output}
                step_count  += 1
                progress     = min(0.05 + step_count * 0.18, 0.95)
                progress_bar.progress(progress)
                msg_idx = min(step_count - 1, len(step_messages) - 1)
                status_text.markdown(f"""
                <div style="text-align:center; font-family:'Cormorant Garamond',serif;
                            font-size:1.15rem; color:#90E0EF; margin:1rem 0; font-style:italic;">
                    {step_messages[msg_idx]}
                </div>
                """, unsafe_allow_html=True)

        progress_bar.progress(1.0)
        status_text.markdown("""
        <div style="text-align:center; font-family:'Cormorant Garamond',serif;
                    font-size:1.15rem; color:#90E0EF; margin:1rem 0;">
            Your reading is ready.
        </div>
        """, unsafe_allow_html=True)

        st.session_state.result  = final_result
        st.session_state.running = False
        st.rerun()

    result = st.session_state.result
    if not result:
        st.warning("Something went wrong. Please start over.")
        if st.button("Start over"):
            for k in list(st.session_state.keys()): del st.session_state[k]
            st.rerun()
        return

    if result.get("error"):
        st.error(result["error"])
        if st.button("Start over"):
            for k in list(st.session_state.keys()): del st.session_state[k]
            st.rerun()
        return

    narrative   = result.get("reading_narrative", {})
    season      = result.get("life_season", {})
    guna        = result.get("guna_state", "Motion")
    guna_scores = result.get("guna_score", {})
    palm        = result.get("dominant_palm_reading", {})
    growth      = result.get("growth_delta", {})
    antidote    = result.get("antidote_card", {})
    fortune     = result.get("fortune_outlook", {})

    if narrative.get("greeting"):
        st.markdown(f"""
        <div class="sutradhar-msg" style="font-family:'Cormorant Garamond',serif; font-size:1.1rem;">
            {narrative["greeting"]}
        </div>
        """, unsafe_allow_html=True)

    # Three pillars — intuitive display
    # Clean the guna value — always a plain string from the pipeline
    if hasattr(guna, 'value'):
        guna_raw = guna.value          # enum object -> "Rest" / "Motion" / "Clarity"
    else:
        guna_raw = str(guna)           # already a string

    # Strip any leftover prefix defensively
    guna_str  = guna_raw.split(".")[-1].strip()

    # Map internal labels to plain universal language
    ENERGY_LABELS = {
        "Rest":    "Low Energy",
        "Motion":  "High Drive",
        "Clarity": "In the Zone",
    }
    ENERGY_DESC = {
        "Rest":    "Your tank is running low right now.",
        "Motion":  "You are moving fast and burning bright.",
        "Clarity": "Sharp, balanced and ready to act.",
    }
    energy_label = ENERGY_LABELS.get(guna_str, guna_str)
    guna_icon = {"Rest": "🌙", "Motion": "🔥", "Clarity": "✨"}.get(guna_str, "🔺")
    g         = guna_scores

    guna_plain = {
        "Rest":    (
            "You are in a low-energy, recovery phase right now. Your body and mind are asking for rest, not more output. This is a natural cycle — not a sign something is wrong.",
            "The most productive thing you can do right now is slow down deliberately. Forced action in this state usually leads to poor decisions."
        ),
        "Motion":  (
            "You are in a high-drive phase. Your energy is strong but your attention is pulled in many directions at once, which can feel like progress without real momentum.",
            "Pick one priority and commit to it fully. The problem is not lack of energy — it is too many open tabs."
        ),
        "Clarity": (
            "You are in a rare, balanced state — energised and mentally clear at the same time. Your thinking is sharp and your instincts are unusually reliable right now.",
            "Act on the decisions and conversations you have been postponing. This window of clear-headedness does not stay indefinitely."
        ),
    }.get(guna_str, ("Your energy is in a transitional phase right now.", "Take stock before taking action."))

    season_plain = season.get("what_this_means", "")[:200] if season else ""
    friction     = season.get("current_friction_level", "medium") if season else "medium"
    friction_plain = {"low": "Things are moving with relatively little resistance right now.", "medium": "There is moderate friction in your path — progress is possible but requires deliberate effort.", "high": "You are navigating a genuinely demanding period. The resistance is real, and pushing harder is not always the answer."}.get(friction, "")
    fc = {"low": "#90E0EF", "medium": "#F4A261", "high": "#E8873A"}.get(friction, "#888")

    col1, col2, col3 = st.columns(3)
    with col1:
        icon  = season.get("season_icon", "🌿") if season else "🌿"
        sname = season.get("season_name", "Transition Chapter") if season else "Transition Chapter"
        dur   = season.get("duration_description", "") if season else ""
        st.markdown(f"""
        <div class="sutra-card" style="min-height:200px;">
            <div class="sutra-card-label">Read the Stars</div>
            <div style="font-size:1.8rem; margin-bottom:0.4rem;">{icon}</div>
            <div style="font-family:'Cormorant Garamond',serif; font-size:1.15rem; color:#F0F8FF; margin-bottom:0.5rem;">{sname}</div>
            <div style="font-size:0.82rem; color:rgba(240,248,255,0.6); line-height:1.65; margin-bottom:0.6rem;">
                Think of this as the weather you are currently flying through.
                Your planetary chart shows you are in a period of <strong style="color:#90E0EF;">{sname}</strong>.
            </div>
            <div style="font-size:0.78rem; color:{fc}; line-height:1.5;">{friction_plain}</div>
            <div style="font-size:0.72rem; color:rgba(240,248,255,0.3); margin-top:0.5rem;">{dur}</div>
        </div>
        """, unsafe_allow_html=True)

    with col2:
        st.markdown(f"""
        <div class="sutra-card" style="min-height:200px;">
            <div class="sutra-card-label">Check Your Energy</div>
            <div style="font-size:1.8rem; margin-bottom:0.4rem;">{guna_icon}</div>
            <div style="font-family:'Cormorant Garamond',serif; font-size:1.15rem; color:#F0F8FF; margin-bottom:0.5rem;">{energy_label}</div>
            <div style="font-size:0.82rem; color:rgba(240,248,255,0.6); line-height:1.65; margin-bottom:0.8rem;">{guna_plain[0]}</div>
            <div style="font-size:0.78rem; color:#90E0EF; line-height:1.5; font-style:italic;">{guna_plain[1]}</div>
            <div style="margin-top:0.8rem;">
                <div style="font-size:0.65rem; color:rgba(240,248,255,0.3); margin-bottom:0.3rem;">
                    Recharging {g.get("rest",0)}%  ·  Driving {g.get("motion",0)}%  ·  Flowing {g.get("clarity",0)}%
                </div>
            </div>
        </div>
        """, unsafe_allow_html=True)

    with col3:
        hand_shape = palm.get("hand_shape", {})
        st.markdown(f"""
        <div class="sutra-card" style="min-height:200px;">
            <div class="sutra-card-label">Read Your Hand</div>
            <div style="font-size:1.8rem; margin-bottom:0.4rem;">✋</div>
            <div style="font-family:'Cormorant Garamond',serif; font-size:1.15rem; color:#F0F8FF; margin-bottom:0.5rem;">
                {hand_shape.get("type","Air")} Hand
            </div>
            <div style="font-size:0.82rem; color:rgba(240,248,255,0.6); line-height:1.65; margin-bottom:0.5rem;">
                {hand_shape.get("meaning","")}
            </div>
            <div style="font-size:0.78rem; color:#90E0EF; line-height:1.5;">
                Core strength: {palm.get("key_strength","")[:80]}
            </div>
        </div>
        """, unsafe_allow_html=True)

    # Reading
    st.markdown("""
    <div style="font-family:'Cormorant Garamond',serif; font-size:1.6rem; color:#F0F8FF;
                margin:2rem 0 1rem; padding-top:0.5rem; border-top:1px solid rgba(0,180,216,0.15);">
        Your Reading
    </div>
    """, unsafe_allow_html=True)

    if narrative.get("observation"):
        st.markdown(f"""
        <div class="reading-observation">
            <div style="font-size:0.62rem; letter-spacing:0.22em; text-transform:uppercase;
                        color:rgba(240,248,255,0.35); margin-bottom:0.5rem;">Observation</div>
            {narrative["observation"]}
        </div>""", unsafe_allow_html=True)

    if narrative.get("caution"):
        st.markdown(f"""
        <div class="reading-caution">
            <div style="font-size:0.62rem; letter-spacing:0.22em; text-transform:uppercase;
                        color:#F4A261; margin-bottom:0.5rem;">Navigate With Care</div>
            {narrative["caution"]}
        </div>""", unsafe_allow_html=True)

    if narrative.get("actionable_reset"):
        st.markdown(f"""
        <div class="reading-reset">
            <div style="font-size:0.62rem; letter-spacing:0.22em; text-transform:uppercase;
                        color:#90E0EF; margin-bottom:0.5rem;">Your Reset</div>
            {narrative["actionable_reset"]}
        </div>""", unsafe_allow_html=True)

    # Antidote Card
    if antidote:
        st.markdown(f"""
        <div style="font-family:'Cormorant Garamond',serif; font-size:1.5rem;
                    color:#F0F8FF; margin:2rem 0 0.3rem;">🎴 Your Daily Antidote</div>
        <div class="sutra-card-label" style="margin-bottom:1.2rem;">{antidote.get("antidote_title","")}</div>
        """, unsafe_allow_html=True)

        for key, icon, label in [
            ("environment", "🏠", "Environment · Vastu"),
            ("body",        "🌿", "Body · Ayurveda"),
            ("behaviour",   "🧠", "Behaviour · Mindset"),
        ]:
            tier = antidote.get(key, {})
            if tier:
                st.markdown(f"""
                <div class="antidote-tier">
                    <div class="antidote-tier-title">{icon} {label}</div>
                    <div class="antidote-action">{tier.get("action","")}</div>
                    <div class="antidote-why">{tier.get("why","")}</div>
                    <div class="antidote-time">{tier.get("time_required","")}</div>
                </div>""", unsafe_allow_html=True)

        if antidote.get("mantra"):
            st.markdown(f'<div class="mantra-box">"{antidote["mantra"]}"</div>', unsafe_allow_html=True)


    # Fortune Outlook
    if fortune:
        tomorrow  = fortune.get("tomorrow", {})
        next_week = fortune.get("next_week", {})

        st.markdown("""
        <div style="font-family:'Cormorant Garamond',serif; font-size:1.5rem;
                    color:#F0F8FF; margin:2rem 0 0.3rem;">🔮 Fortune Outlook</div>
        <div class="sutra-card-label" style="margin-bottom:1.5rem;">
            What the planetary currents are bringing your way
        </div>
        """, unsafe_allow_html=True)

        col_t, col_w = st.columns(2)

        with col_t:
            score_t    = tomorrow.get("fortune_score", 7)
            score_dots = "●" * score_t + "○" * (10 - score_t)
            ef         = tomorrow.get("energy_forecast", "medium")
            ef_color   = {"high": "#90E0EF", "medium": "#F4A261", "low": "#888"}.get(ef, "#888")
            bw         = tomorrow.get("best_window", "morning")
            st.markdown(f"""
            <div class="sutra-card" style="min-height:220px;">
                <div class="sutra-card-label">Tomorrow</div>
                <div style="font-family:'Cormorant Garamond',serif; font-size:1.15rem;
                            color:#F0F8FF; line-height:1.4; margin-bottom:0.8rem; font-style:italic;">
                    {tomorrow.get("headline","")}
                </div>
                <div style="display:flex; gap:0.6rem; margin-bottom:0.8rem; flex-wrap:wrap;">
                    <span style="background:rgba(0,180,216,0.12); border:1px solid rgba(0,180,216,0.2);
                                 border-radius:20px; padding:0.2rem 0.8rem; font-size:0.72rem; color:#90E0EF;">
                        Focus: {tomorrow.get("focus_area","")}
                    </span>
                    <span style="background:rgba(0,180,216,0.08); border:1px solid rgba(0,180,216,0.15);
                                 border-radius:20px; padding:0.2rem 0.8rem; font-size:0.72rem; color:{ef_color};">
                        Energy: {ef.title()}
                    </span>
                    <span style="background:rgba(0,180,216,0.08); border:1px solid rgba(0,180,216,0.15);
                                 border-radius:20px; padding:0.2rem 0.8rem; font-size:0.72rem; color:rgba(240,248,255,0.5);">
                        Best window: {bw}
                    </span>
                </div>
                <div style="font-size:0.82rem; color:rgba(240,248,255,0.5); line-height:1.6;
                            margin-bottom:0.8rem; padding:0.7rem; background:rgba(244,162,97,0.08);
                            border-radius:8px; border-left:2px solid #F4A261;">
                    Watch out: {tomorrow.get("watch_out","")}
                </div>
                <div style="font-size:0.7rem; color:rgba(240,248,255,0.3); margin-top:0.3rem;">
                    Fortune score
                </div>
                <div style="font-size:0.85rem; color:#00B4D8; letter-spacing:0.05em;">{score_dots} {score_t}/10</div>
            </div>
            """, unsafe_allow_html=True)

        with col_w:
            score_w    = next_week.get("fortune_score", 7)
            score_dots_w = "●" * score_w + "○" * (10 - score_w)
            tone       = next_week.get("overall_tone", "Steady")
            peak       = next_week.get("peak_day", "Wednesday")
            sectors    = next_week.get("sectors_active", [])
            sectors_str = "  ·  ".join(sectors)
            st.markdown(f"""
            <div class="sutra-card" style="min-height:220px;">
                <div class="sutra-card-label">Next 7 Days</div>
                <div style="font-family:'Cormorant Garamond',serif; font-size:1.15rem;
                            color:#F0F8FF; line-height:1.4; margin-bottom:0.8rem; font-style:italic;">
                    {next_week.get("headline","")}
                </div>
                <div style="display:flex; gap:0.6rem; margin-bottom:0.8rem; flex-wrap:wrap;">
                    <span style="background:rgba(0,180,216,0.12); border:1px solid rgba(0,180,216,0.2);
                                 border-radius:20px; padding:0.2rem 0.8rem; font-size:0.72rem; color:#90E0EF;">
                        Tone: {tone}
                    </span>
                    <span style="background:rgba(0,180,216,0.08); border:1px solid rgba(0,180,216,0.15);
                                 border-radius:20px; padding:0.2rem 0.8rem; font-size:0.72rem; color:rgba(240,248,255,0.5);">
                        Peak day: {peak}
                    </span>
                </div>
                <div style="font-size:0.75rem; color:rgba(240,248,255,0.35); margin-bottom:0.4rem;">Active areas</div>
                <div style="font-size:0.78rem; color:#90E0EF; margin-bottom:0.8rem;">{sectors_str}</div>
                <div style="font-size:0.82rem; color:rgba(240,248,255,0.6); line-height:1.6; margin-bottom:0.5rem;
                            padding:0.7rem; background:rgba(0,180,216,0.07); border-radius:8px;
                            border-left:2px solid #00B4D8;">
                    {next_week.get("main_opportunity","")}
                </div>
                <div style="font-size:0.7rem; color:rgba(240,248,255,0.3); margin-top:0.3rem;">
                    Fortune score
                </div>
                <div style="font-size:0.85rem; color:#00B4D8; letter-spacing:0.05em;">{score_dots_w} {score_w}/10</div>
            </div>
            """, unsafe_allow_html=True)

    # Expandable details
    if growth:
        with st.expander("Your Growth Story  —  Innate vs Earned"):
            cola, colb = st.columns(2)
            with cola:
                st.markdown(f"""
                <div class="sutra-card-label">Who you have become</div>
                <div style="color:rgba(240,248,255,0.78); font-size:0.9rem; line-height:1.7;">
                    {growth.get("grown_stronger","")}
                </div>""", unsafe_allow_html=True)
            with colb:
                st.markdown(f"""
                <div class="sutra-card-label">Still emerging</div>
                <div style="color:rgba(240,248,255,0.78); font-size:0.9rem; line-height:1.7;">
                    {growth.get("still_emerging","")}
                </div>""", unsafe_allow_html=True)
            st.markdown(f"""
            <div style="background:rgba(0,180,216,0.06); border-radius:10px; padding:1rem;
                        margin-top:1rem; font-style:italic; color:rgba(240,248,255,0.55);
                        font-size:0.87rem; line-height:1.7; border:1px solid rgba(0,180,216,0.12);">
                {growth.get("encouragement","")}
            </div>""", unsafe_allow_html=True)

    if palm:
        with st.expander("Full Palm Analysis  —  Kiro Method"):
            for line_key, label in [("heart_line","Heart Line"),("head_line","Head Line"),
                                     ("life_line","Life Line"),("fate_line","Fate Line")]:
                line = palm.get(line_key, {})
                if line:
                    q = line.get("quality","moderate")
                    st.markdown(f"""
                    <div class="palm-line">
                        <span class="palm-line-name">{label}</span>
                        <span class="palm-line-quality quality-{q.lower()}">{q.title()}</span>
                        <span style="font-size:0.82rem; color:rgba(240,248,255,0.5);
                                     flex:1; margin-left:0.5rem; line-height:1.55;">
                            {line.get("observation","")}
                        </span>
                    </div>""", unsafe_allow_html=True)

    if season:
        with st.expander("Full Life Season Forecast"):
            st.markdown(f"""
            <div style="color:rgba(240,248,255,0.72); font-size:0.9rem; line-height:1.8; margin-bottom:1rem;">
                {season.get("what_this_means","")}
            </div>
            <div style="background:rgba(0,180,216,0.07); border-radius:12px; padding:1rem; margin-bottom:0.8rem;">
                <div class="sutra-card-label">Opportunity Window</div>
                <div style="color:rgba(240,248,255,0.78); font-size:0.9rem;">
                    {season.get("opportunity_window","")}
                </div>
            </div>
            <div style="background:rgba(10,22,40,0.5); border-radius:12px; padding:1rem;">
                <div class="sutra-card-label">Navigation Tip</div>
                <div style="color:rgba(240,248,255,0.78); font-size:0.9rem; font-style:italic;">
                    {season.get("navigation_tip","")}
                </div>
            </div>""", unsafe_allow_html=True)

    if narrative.get("closing_line"):
        st.markdown(f"""
        <div style="text-align:center; font-family:'Cormorant Garamond',serif;
                    font-size:1.12rem; color:rgba(240,248,255,0.38); font-style:italic;
                    margin:2rem 0 1rem; padding-top:1.5rem; border-top:1px solid rgba(0,180,216,0.1);">
            {narrative["closing_line"]}
        </div>""", unsafe_allow_html=True)

    # ── Chatbot ────────────────────────────────────────────────────────────────

    st.markdown("""
    <div style="margin-top:2.5rem; padding-top:1.5rem; border-top:1px solid rgba(0,180,216,0.2);">
        <div style="font-family:'Cormorant Garamond',serif; font-size:1.5rem;
                    color:#F0F8FF; margin-bottom:0.3rem;">💬 Continue with Sutradhar</div>
        <div class="sutra-card-label" style="margin-bottom:1.2rem;">
            Ask about your reading, your challenges, or what to do next
        </div>
    </div>
    """, unsafe_allow_html=True)

    for msg in st.session_state.chat_history:
        if msg["role"] == "user":
            st.markdown(f"""
            <div style="display:flex; flex-direction:column; align-items:flex-end; margin-bottom:0.8rem;">
                <div class="chat-avatar chat-avatar-user">You</div>
                <div class="chat-bubble-user">{msg["content"]}</div>
            </div>""", unsafe_allow_html=True)
        else:
            st.markdown(f"""
            <div style="display:flex; flex-direction:column; align-items:flex-start; margin-bottom:0.8rem;">
                <div class="chat-avatar chat-avatar-sutra">✦ Sutradhar</div>
                <div class="chat-bubble-sutra">{msg["content"]}</div>
            </div>""", unsafe_allow_html=True)

    with st.form("chat_form", clear_on_submit=True):
        user_input = st.text_area(
            "Ask Sutradhar",
            placeholder="What does my life season mean for my career right now? How do I work with my current energy state?",
            height=80,
            label_visibility="collapsed"
        )
        submitted = st.form_submit_button("Send")

    if submitted and user_input.strip():
        _run_chat(user_input.strip(), result)

    st.markdown("<div style='margin-top:1.5rem;'></div>", unsafe_allow_html=True)
    col1, col2, col3 = st.columns([2, 1, 2])
    with col2:
        if st.button("New reading", use_container_width=True):
            for k in list(st.session_state.keys()): del st.session_state[k]
            st.rerun()


def _run_chat(user_message: str, reading: dict):
    import anthropic

    st.session_state.chat_history.append({"role": "user", "content": user_message})

    narrative = reading.get("reading_narrative", {})
    season    = reading.get("life_season", {})
    guna_raw  = reading.get("guna_state", "Motion")
    guna      = guna_raw.value.split(".")[-1] if hasattr(guna_raw, "value") else str(guna_raw).split(".")[-1]
    palm      = reading.get("dominant_palm_reading", {})
    antidote  = reading.get("antidote_card", {})

    system_prompt = f"""You are Sutradhar, a wise and warm life guidance companion within the Sutra app.
You have completed a full life reading for this person and they want to continue the conversation.

Their reading context:

LIFE SEASON: {season.get("season_name","")}
Theme: {season.get("primary_theme","")}
What this means: {season.get("what_this_means","")}
Opportunity: {season.get("opportunity_window","")}
Friction level: {season.get("current_friction_level","")}

PALM READING:
Hand type: {palm.get("hand_shape",{}).get("type","")}
Character: {palm.get("overall_character","")}
Key strength: {palm.get("key_strength","")}
Key challenge: {palm.get("key_challenge","")}

ENERGY STATE: {guna.value.split(".")[-1] if hasattr(guna, "value") else str(guna).split(".")[-1]}

READING GIVEN:
Observation: {narrative.get("observation","")}
Caution: {narrative.get("caution","")}
Reset: {narrative.get("actionable_reset","")}

DAILY ANTIDOTE: {antidote.get("antidote_title","")}

Response guidelines:
Respond as a trusted advisor who knows this person through their reading.
Ground every response in the actual reading data above.
Use the Sandwich Method for advice: what you observe, what to be careful of, then a specific action.
Be specific and practical rather than generic.
Keep responses to 3 to 5 sentences unless a question genuinely requires more depth.
Never use Sanskrit jargon or em dashes as separators.
Write in warm, flowing prose rather than bullet points.
Speak directly and with genuine care."""

    messages = []
    for msg in st.session_state.chat_history[:-1]:
        messages.append({"role": msg["role"], "content": msg["content"]})
    messages.append({"role": "user", "content": user_message})

    try:
        client   = anthropic.Anthropic()
        response = client.messages.create(
            model      = "claude-opus-4-6",
            max_tokens = 600,
            system     = system_prompt,
            messages   = messages,
        )
        reply = response.content[0].text
        st.session_state.chat_history.append({"role": "assistant", "content": reply})
    except Exception as e:
        st.session_state.chat_history.append({
            "role": "assistant",
            "content": f"I was unable to respond just now. Please try again. ({str(e)[:80]})"
        })

    st.rerun()


def main():
    init_session()
    render_sidebar()
    step = st.session_state.step
    if step == 1:   step_welcome()
    elif step == 2: step_palms()
    elif step == 3: step_birth()
    elif step == 4: step_flow()
    elif step == 5: step_reading()


if __name__ == "__main__":
    main()
