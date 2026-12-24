/** DOM selectors for the Archive Curator panel. These are not a network API. */
export type ControlId = "desk" | "assign" | "check" | "undo" | "reset";
export type OutputId = "summary" | "readers" | "desks" | "clues" | "status";
export type ComponentSlug = "archive-curator";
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
