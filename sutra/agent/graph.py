"""
Sutradhar — LangGraph State Machine
The complete life reading pipeline: Palm → Season → Guna → Synthesis → Antidote
"""
from langgraph.graph import StateGraph, END
from .state import SutraState
from .nodes import (
    analyse_dominant_palm,
    analyse_nondominant_palm,
    compute_growth_delta,
    calculate_life_season,
    calculate_guna_state,
    synthesise_reading,
    generate_antidote,
    generate_fortune,
)


def check_palm_quality(state: SutraState) -> str:
    """Route based on image quality check."""
    if state.get("error"):
        return "error_end"
    if state.get("image_quality_ok") is False:
        return "retry_palm"  # In demo, we just proceed anyway
    return "proceed"


def check_for_errors(state: SutraState) -> str:
    """Generic error check between nodes."""
    if state.get("error"):
        return "error_end"
    return "proceed"


def build_graph() -> StateGraph:
    graph = StateGraph(SutraState)

    # ── Add all nodes ──
    graph.add_node("analyse_dominant_palm", analyse_dominant_palm)
    graph.add_node("analyse_nondominant_palm", analyse_nondominant_palm)
    graph.add_node("compute_growth_delta", compute_growth_delta)
    graph.add_node("calculate_life_season", calculate_life_season)
    graph.add_node("calculate_guna_state", calculate_guna_state)
    graph.add_node("synthesise_reading", synthesise_reading)
    graph.add_node("generate_antidote", generate_antidote)
    graph.add_node("generate_fortune", generate_fortune)

    # ── Entry point ──
    graph.set_entry_point("analyse_dominant_palm")

    # ── Edges with quality gate after dominant palm ──
    graph.add_conditional_edges(
        "analyse_dominant_palm",
        check_palm_quality,
        {
            "proceed": "analyse_nondominant_palm",
            "retry_palm": "analyse_dominant_palm",  # Will loop once, then proceed
            "error_end": END
        }
    )

    graph.add_conditional_edges(
        "analyse_nondominant_palm",
        check_for_errors,
        {"proceed": "compute_growth_delta", "error_end": END}
    )

    graph.add_conditional_edges(
        "compute_growth_delta",
        check_for_errors,
        {"proceed": "calculate_life_season", "error_end": END}
    )

    graph.add_conditional_edges(
        "calculate_life_season",
        check_for_errors,
        {"proceed": "calculate_guna_state", "error_end": END}
    )

    # Guna is pure calculation — no LLM call, no error expected
    graph.add_edge("calculate_guna_state", "synthesise_reading")

    graph.add_conditional_edges(
        "synthesise_reading",
        check_for_errors,
        {"proceed": "generate_antidote", "error_end": END}
    )

    graph.add_conditional_edges(
        "generate_antidote",
        check_for_errors,
        {"proceed": "generate_fortune", "error_end": END}
    )

    graph.add_edge("generate_fortune", END)

    return graph.compile()


# Compiled agent — import this in app.py
sutradhar = build_graph()
