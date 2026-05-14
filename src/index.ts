import { createQualityGateViewModel } from "./status";

type PcfContext = {
  parameters: {
    score: { raw?: number | null };
    label?: { raw?: string | null };
  };
};

export class QualityGateControl {
  private container?: HTMLDivElement;

  public init(context: PcfContext, notifyOutputChanged: () => void, state: Record<string, unknown>, container: HTMLDivElement): void {
    this.container = container;
    this.updateView(context);
  }

  public updateView(context: PcfContext): void {
    if (!this.container) {
      return;
    }

    const model = createQualityGateViewModel(context.parameters.score.raw ?? 0, context.parameters.label?.raw ?? undefined);
    this.container.innerHTML = "";
    this.container.appendChild(renderQualityGate(model.label, model.score, model.state, model.message));
  }

  public getOutputs(): Record<string, never> {
    return {};
  }

  public destroy(): void {
    this.container?.replaceChildren();
  }
}

export function renderQualityGate(label: string, score: number, state: string, message: string): HTMLDivElement {
  const root = document.createElement("div");
  root.setAttribute("role", "status");
  root.setAttribute("aria-label", `${label}: ${message}`);
  root.style.cssText = [
    "font-family: Segoe UI, Arial, sans-serif",
    "display: inline-flex",
    "align-items: center",
    "gap: 8px",
    "border: 1px solid #d0d7de",
    "border-radius: 6px",
    "padding: 8px 10px",
    "background: #ffffff",
    "color: #24292f"
  ].join(";");

  const dot = document.createElement("span");
  dot.style.cssText = [
    "width: 10px",
    "height: 10px",
    "border-radius: 50%",
    `background: ${state === "passed" ? "#1f883d" : state === "review" ? "#bf8700" : "#cf222e"}`
  ].join(";");

  const text = document.createElement("span");
  text.textContent = `${label}: ${score}% - ${message}`;

  root.append(dot, text);
  return root;
}
