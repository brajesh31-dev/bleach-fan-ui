/** DOM selectors for the Courtyard Tea Tray panel. These are not a network API. */
export type ControlId = "color" | "clear";
export type OutputId = "summary" | "tray" | "status";
export type ComponentSlug = "courtyard-tea-tray";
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
