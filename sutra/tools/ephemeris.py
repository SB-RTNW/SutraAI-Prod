"""
Ephemeris tool — wraps Swiss Ephemeris (pyswisseph) for Vedic sidereal calculations.
Falls back to a realistic stub if pyswisseph is not installed.
"""
import datetime
from typing import Optional

# Zodiac sign names
SIGNS = [
    "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
    "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
]

PLANETS = {
    "Sun": 0,
    "Moon": 1,
    "Mercury": 2,
    "Venus": 3,
    "Mars": 4,
    "Jupiter": 5,
    "Saturn": 6,
}

# Lahiri ayanamsa (standard for Vedic/Jyotish)
LAHIRI_AYANAMSA = 23.85


def degrees_to_sign(degrees: float) -> dict:
    """Convert ecliptic degrees to zodiac sign + degree within sign."""
    sign_num = int(degrees / 30) % 12
    degree_in_sign = degrees % 30
    return {
        "sign": SIGNS[sign_num],
        "degree": round(degree_in_sign, 2),
        "sign_number": sign_num
    }


def get_planetary_positions(
    date_str: str,
    time_str: Optional[str] = None,
    lat: float = 0.0,
    lon: float = 0.0
) -> dict:
    """
    Calculate sidereal (Vedic) planetary positions using Swiss Ephemeris.
    Falls back to stub for demo mode if pyswisseph unavailable.
    """
    try:
        import swisseph as swe
        return _calculate_with_swisseph(swe, date_str, time_str, lat, lon)
    except ImportError:
        return _stub_positions(date_str)
    except Exception:
        return _stub_positions(date_str)


def _calculate_with_swisseph(swe, date_str: str, time_str: Optional[str], lat: float, lon: float) -> dict:
    """Real calculation using Swiss Ephemeris."""
    # Parse date
    date = datetime.date.fromisoformat(date_str)
    hour = 12.0  # default to solar noon
    if time_str:
        try:
            t = datetime.time.fromisoformat(time_str)
            hour = t.hour + t.minute / 60.0
        except ValueError:
            pass

    # Julian day number
    jd = swe.julday(date.year, date.month, date.day, hour)

    # Set Lahiri ayanamsa for Vedic calculations
    swe.set_sid_mode(swe.SIDM_LAHIRI)

    positions = {}
    for planet_name, planet_id in PLANETS.items():
        try:
            result, _ = swe.calc_ut(jd, planet_id, swe.FLG_SIDEREAL | swe.FLG_SPEED)
            lon_deg = result[0]
            retrograde = result[3] < 0  # negative speed = retrograde
            sign_data = degrees_to_sign(lon_deg)
            positions[planet_name] = {
                **sign_data,
                "retrograde": retrograde,
                "longitude": round(lon_deg, 4)
            }
        except Exception:
            positions[planet_name] = {"sign": "Unknown", "degree": 0, "retrograde": False}

    # Also calculate current transits (today)
    today = datetime.date.today()
    jd_today = swe.julday(today.year, today.month, today.day, 12.0)

    transit_positions = {}
    for planet_name, planet_id in PLANETS.items():
        try:
            result, _ = swe.calc_ut(jd_today, planet_id, swe.FLG_SIDEREAL | swe.FLG_SPEED)
            lon_deg = result[0]
            sign_data = degrees_to_sign(lon_deg)
            transit_positions[planet_name] = {
                **sign_data,
                "retrograde": result[3] < 0,
                "longitude": round(lon_deg, 4)
            }
        except Exception:
            transit_positions[planet_name] = {"sign": "Unknown", "degree": 0}

    return {
        "natal": positions,
        "transits": transit_positions,
        "calculation_date": today.isoformat(),
        "ayanamsa": "Lahiri (Vedic/Sidereal)",
        "source": "Swiss Ephemeris"
    }


def _stub_positions(date_str: str) -> dict:
    """
    Realistic stub planetary positions for demo purposes.
    Returns plausible Vedic sidereal data.
    TODO: Replace with real pyswisseph calculation in production.
    """
    import hashlib

    # Use DOB to seed "personalized" stub data (consistent per user)
    seed = int(hashlib.md5(date_str.encode()).hexdigest()[:8], 16)

    natal_signs = [SIGNS[((seed + i * 37) % 12)] for i in range(7)]
    natal_degrees = [round((seed * (i + 1) * 7.3) % 30, 1) for i in range(7)]

    today = datetime.date.today()
    transit_signs = [SIGNS[((seed + i * 17 + today.month) % 12)] for i in range(7)]

    planet_names = list(PLANETS.keys())

    natal = {}
    transits = {}
    for i, name in enumerate(planet_names):
        natal[name] = {
            "sign": natal_signs[i],
            "degree": natal_degrees[i],
            "sign_number": SIGNS.index(natal_signs[i]),
            "retrograde": (seed + i) % 5 == 0,
            "longitude": round(SIGNS.index(natal_signs[i]) * 30 + natal_degrees[i], 2)
        }
        transits[name] = {
            "sign": transit_signs[i],
            "degree": round((seed * (i + 2) * 3.1) % 30, 1),
            "sign_number": SIGNS.index(transit_signs[i]),
            "retrograde": (seed + i + 1) % 7 == 0,
            "longitude": round(SIGNS.index(transit_signs[i]) * 30 + (seed * i * 3.1) % 30, 2)
        }

    return {
        "natal": natal,
        "transits": transits,
        "calculation_date": today.isoformat(),
        "ayanamsa": "Lahiri (Vedic/Sidereal)",
        "source": "Demo Stub — install pyswisseph for real calculations"
    }


def geocode_city(city: str) -> tuple[float, float]:
    """
    Geocode a city name to lat/lon using geopy.
    Falls back to (0, 0) if unavailable.
    """
    try:
        from geopy.geocoders import Nominatim
        geolocator = Nominatim(user_agent="sutra_app")
        location = geolocator.geocode(city, timeout=10)
        if location:
            return location.latitude, location.longitude
    except Exception:
        pass

    # Stub fallback for common cities
    city_coords = {
        "mumbai": (19.0760, 72.8777),
        "delhi": (28.6139, 77.2090),
        "london": (51.5074, -0.1278),
        "new york": (40.7128, -74.0060),
        "dubai": (25.2048, 55.2708),
        "singapore": (1.3521, 103.8198),
        "sydney": (-33.8688, 151.2093),
        "toronto": (43.6532, -79.3832),
    }
    return city_coords.get(city.lower(), (28.6139, 77.2090))  # Default: Delhi
