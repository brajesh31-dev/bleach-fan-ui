/** DOM selectors for the School Bulletin panel. These are not a network API. */
export type ControlId = "title" | "body" | "date";
export type OutputId = "summary" | "paper" | "title-out" | "body-out" | "date-out" | "status";
export type ComponentSlug = "school-bulletin";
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
