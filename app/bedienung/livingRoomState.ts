export type Control = "touch" | "voice" | "dial" | "photo" | "card";
export type Device = "tv" | "tablet";

export type Room = {
  device: Device;
  control: Control;
  calling: boolean;
  dialSelected: boolean;
};

export const initialRoom: Room = { device: "tv", control: "card", calling: false, dialSelected: false };

type Action =
  | { type: "device"; device: Device }
  | { type: "control"; control: Control }
  | { type: "turn" }
  | { type: "start"; control: Control }
  | { type: "end" };

export function updateRoom(state: Room, action: Action): Room {
  switch (action.type) {
    case "device":
      return { ...state, device: action.device };
    case "control":
      return { ...state, control: action.control, calling: false, dialSelected: false };
    case "turn":
      return { ...state, dialSelected: !state.dialSelected };
    case "start":
      if (state.control !== action.control || (action.control === "dial" && !state.dialSelected)) return state;
      return { ...state, calling: true };
    case "end":
      return { ...state, calling: false, dialSelected: false };
  }
}

export function matchesCommand(words: string): boolean {
  return /^(?:(?:hallo inge )?(?:anna anrufen|ruf(?:e)? anna an|call anna))$/.test(
    words.toLowerCase().replace(/[.,!?]/g, "").trim(),
  );
}
