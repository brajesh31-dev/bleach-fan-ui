/** DOM selectors for the Folio Bookmarks panel. These are not a network API. */
export type ControlId = "page" | "label" | "save";
export type OutputId = "summary" | "marks" | "status";
export type ComponentSlug = "folio-bookmarks";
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
