/** DOM selectors for the Ink Panel Collage panel. These are not a network API. */
export type ControlId = "panel" | "front" | "alpha";
export type OutputId = "summary" | "collage" | "status";
export type ComponentSlug = "ink-panel-collage";
export type FixtureAction = {kind: "click"; selector: string} | {kind: "value"; selector: string; value: string};
export interface ExampleScenario {
  component: ComponentSlug;
  title: string;
  description: string;
  actions: FixtureAction[];
  expected: {selector: string; text: string};
}
export interface InitialControlState {
  value: string | null;
  checked: boolean | null;
  disabled: boolean;
}
export interface InitialState {
  summary: string;
  status: string;
  controls: Partial<Record<ControlId, InitialControlState>>;
}
