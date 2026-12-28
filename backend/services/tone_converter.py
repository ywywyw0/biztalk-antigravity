from pathlib import Path

from dotenv import load_dotenv
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_upstage import ChatUpstage

from prompts.templates import PROMPTS

ENV_PATH = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(dotenv_path=ENV_PATH)


def convert_tone(text: str, target_audience: str) -> str:
    """수신 대상에 맞는 시스템 프롬프트를 적용해 Upstage solar-pro4로 말투를 변환한다."""
    system_prompt = PROMPTS[target_audience]
    chat = ChatUpstage(model="solar-pro4")
    response = chat.invoke(
        [
            SystemMessage(content=system_prompt),
            HumanMessage(content=text),
        ]
    )
    return str(response.content).strip()
