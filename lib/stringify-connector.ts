import type { CableConnector } from "./cable-definition"

/** Canonical stock connector DSL; custom mesh dimensions are not encoded. */
export function stringifyConnector(connector: CableConnector): string {
  switch (connector.kind) {
    case "bullet_male":
    case "bullet_female":
      return `bullet${connector.pinCount === 1 ? "" : connector.pinCount}_d${connector.diameter}mm_g${connector.kind === "bullet_male" ? "male" : "female"}`
    case "jst_sh_housing":
      return `jst_sh_pins${connector.pinCount}`
    case "jst_ph_housing":
      return `jst_ph_pins${connector.pinCount}`
    case "usb_c_plug":
      return "usb_c"
    case "nema_5_15p":
      return "nema_5_15p"
    case "iec_c13":
      return "iec_c13"
  }
}
