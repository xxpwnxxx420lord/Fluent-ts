// ============================================================
//  Fluent Interface Suite — Full TypeScript Module
//  https://github.com/dawid-scripts/Fluent
// ============================================================

// ============================================================
//  ENUMS / UNION TYPES
// ============================================================

export type FluentTheme =
    | "Dark"
    | "Darker"
    | "Light"
    | "Aqua"
    | "Amethyst"
    | "Rose";

export type FluentIcon =
    | "" | "home" | "globe" | "user" | "map" | "eye" | "plus"
    | "settings" | "bell" | "star" | "heart" | "info" | "search"
    | "book" | "code" | "terminal" | "layers" | "layout" | "list"
    | "cpu" | "wifi" | "lock" | "unlock" | "key" | "shield"
    | "alert-triangle" | "alert-circle" | "check" | "check-circle"
    | "x" | "x-circle" | "arrow-up" | "arrow-down" | "arrow-left"
    | "arrow-right" | "chevron-up" | "chevron-down" | "chevron-left"
    | "chevron-right" | "compass" | "target" | "crosshair" | "zap"
    | "flame" | "skull" | "ghost" | "sword" | "swords" | "bomb"
    | "activity" | "bar-chart" | "pie-chart" | "trending-up"
    | "trending-down" | "door" | "bulb" | "link" | "tools"
    | "setting" | "magnifier" | "script" | "clock" | "check"
    | (string & {});

export type FluentKeybindMode = "Toggle" | "Hold" | "Always";

// ============================================================
//  NOTIFY
// ============================================================

export interface FluentNotifyOptions {
    Title:       string;
    Content:     string;
    SubContent?: string;
    Duration?:   number;
    Buttons?:    Array<{ Title: string; Callback?: () => void }>;
}

// ============================================================
//  WINDOW
// ============================================================

export interface FluentWindowOptions {
    Title:        string;
    SubTitle?:    string;
    TabWidth?:    number;
    Size?:        UDim2;
    Acrylic?:     boolean;
    Theme?:       FluentTheme;
    MinimizeKey?: Enum["KeyCode"][keyof Enum["KeyCode"]];
}

// ============================================================
//  TAB OPTIONS
// ============================================================

export interface FluentTabOptions {
    Title: string;
    Icon?: FluentIcon;
}

// ============================================================
//  ELEMENT OPTIONS
// ============================================================

export interface FluentButtonOptions {
    Title:        string;
    Description?: string;
    Callback?:    () => void;
}

export interface FluentToggleOptions {
    Title:        string;
    Description?: string;
    Default?:     boolean;
    Callback?:    (value: boolean) => void;
}

export interface FluentSliderOptions {
    Title:        string;
    Description?: string;
    Min:          number;
    Max:          number;
    Default:      number;
    Rounding:     number;
    Callback?:    (value: number) => void;
}

export interface FluentDropdownOptions {
    Title:        string;
    Description?: string;
    Values:       string[];
    Default?:     string | number;
    Multi?:       boolean;
    AllowNull?:   boolean;
    Callback?:    (value: string | { [key: string]: true }) => void;
}

export interface FluentInputOptions {
    Title:        string;
    Description?: string;
    Default?:     string | number;
    Placeholder?: string;
    Numeric?:     boolean;
    Finished?:    boolean;
    MaxLength?:   number;
    Callback?:    (value: string) => void;
}

export interface FluentParagraphOptions {
    Title:    string;
    Content?: string;
}

export interface FluentColorpickerOptions {
    Title:         string;
    Description?:  string;
    Default:       Color3;
    Transparency?: boolean;
    Callback?:     (value: Color3) => void;
}

export interface FluentKeybindOptions {
    Title:            string;
    Description?:     string;
    Default:          string;
    Mode?:            FluentKeybindMode;
    Callback?:        (toggled: boolean) => void;
    ChangedCallback?: (keyCode: unknown) => void;
}

// ============================================================
//  ELEMENT HANDLES  (return values from Add* methods)
// ============================================================

export interface FluentButtonHandle {
    Type: "Button";
    SetTitle(this: this, title: string): void;
    SetDesc(this: this, desc: string): void;
    Destroy(this: this): void;
}

export interface FluentParagraphHandle {
    Type: "Paragraph";
    SetTitle(this: this, title: string): void;
    SetDesc(this: this, desc: string): void;
    Destroy(this: this): void;
}

export interface FluentToggleHandle {
    Value: boolean;
    Type:  "Toggle";
    SetValue(this: this, value: boolean): void;
    OnChanged(this: this, callback: (value: boolean) => void): void;
    SetTitle(this: this, title: string): void;
    SetDesc(this: this, desc: string): void;
    Destroy(this: this): void;
}

export interface FluentSliderHandle {
    Value: number;
    Min:   number;
    Max:   number;
    Type:  "Slider";
    SetValue(this: this, value: number): void;
    OnChanged(this: this, callback: (value: number) => void): void;
    SetTitle(this: this, title: string): void;
    SetDesc(this: this, desc: string): void;
    Destroy(this: this): void;
}

export interface FluentDropdownHandle {
    Value:  string | { [key: string]: true } | undefined;
    Values: string[];
    Multi:  boolean;
    Type:   "Dropdown";
    Open(this: this): void;
    Close(this: this): void;
    SetValue(this: this, value: string | string[] | number): void;
    SetValues(this: this, values?: string[]): void;
    OnChanged(this: this, callback: (value: string | { [key: string]: true }) => void): void;
    GetActiveValues(this: this): number;
    SetTitle(this: this, title: string): void;
    SetDesc(this: this, desc: string): void;
    Destroy(this: this): void;
}

export interface FluentInputHandle {
    Value:   string;
    Numeric: boolean;
    Type:    "Input";
    SetValue(this: this, value: string): void;
    OnChanged(this: this, callback: (value: string) => void): void;
    SetTitle(this: this, title: string): void;
    SetDesc(this: this, desc: string): void;
    Destroy(this: this): void;
}

export interface FluentColorpickerHandle {
    Value:        Color3;
    Transparency: number;
    Hue:          number;
    Sat:          number;
    Vib:          number;
    Type:         "Colorpicker";
    SetValue(this: this, hsv: [number, number, number], transparency?: number): void;
    SetValueRGB(this: this, color: Color3, transparency?: number): void;
    OnChanged(this: this, callback: (value: Color3) => void): void;
    SetTitle(this: this, title: string): void;
    SetDesc(this: this, desc: string): void;
    Destroy(this: this): void;
}

export interface FluentKeybindHandle {
    Value:   string;
    Toggled: boolean;
    Mode:    FluentKeybindMode;
    Type:    "Keybind";
    GetState(this: this): boolean;
    SetValue(this: this, key?: string, mode?: FluentKeybindMode): void;
    OnChanged(this: this, callback: (value: string) => void): void;
    OnClick(this: this, callback: (toggled: boolean) => void): void;
    DoClick(this: this): void;
    Destroy(this: this): void;
}

/** Union of every element handle type */
export type AnyFluentHandle =
    | FluentToggleHandle
    | FluentSliderHandle
    | FluentDropdownHandle
    | FluentInputHandle
    | FluentColorpickerHandle
    | FluentKeybindHandle;

/** The global Options table Fluent populates when you pass an id */
export type FluentOptions = { [id: string]: AnyFluentHandle | undefined };

// ============================================================
//  SECTION
// ============================================================

export interface FluentSectionHandle extends FluentElementContainer {
    Container: Instance;
}

// ============================================================
//  ELEMENT CONTAINER  (Tab + Section both implement this)
// ============================================================

export interface FluentElementContainer {
    AddButton(options: FluentButtonOptions): FluentButtonHandle;

    AddToggle(id: string, options: FluentToggleOptions): FluentToggleHandle;

    AddSlider(id: string, options: FluentSliderOptions): FluentSliderHandle;

    AddDropdown(id: string, options: FluentDropdownOptions): FluentDropdownHandle;

    AddInput(id: string, options: FluentInputOptions): FluentInputHandle;

    AddColorpicker(id: string, options: FluentColorpickerOptions): FluentColorpickerHandle;

    AddKeybind(id: string, options: FluentKeybindOptions): FluentKeybindHandle;

    AddParagraph(options: FluentParagraphOptions): FluentParagraphHandle;

    AddSection(title: string): FluentSectionHandle;
}

// ============================================================
//  TAB
// ============================================================

export interface FluentTab extends FluentElementContainer {
    Name:           string;
    ContainerFrame: ScrollingFrame;
    Container:      ScrollingFrame;
    ScrollFrame:    ScrollingFrame;
}

// ============================================================
//  WINDOW
// ============================================================

export interface FluentWindow {
    /** Add a navigation tab */
    AddTab(options: FluentTabOptions): FluentTab;

    /** Select a tab by 1-based index */
    SelectTab(index: number): void;

    /** Maximize or restore the window */
    Maximize(state: boolean): void;

    /** Toggle minimize (hide / show) */
    Minimize(): void;

    /** Destroy and clean up the window */
    Destroy(): void;

    /** Show a modal confirmation dialog */
    Dialog(options: {
        Title:    string;
        Content:  string;
        Buttons?: Array<{ Title: string; Callback?: () => void }>;
    }): void;
}

// ============================================================
//  FLUENT LIBRARY
// ============================================================

export interface FluentLibrary {
    Version:      string;
    OpenFrames:   Frame[];
    Options:      FluentOptions;
    Themes:       FluentTheme[];
    Window:       FluentWindow | undefined;
    Theme:        FluentTheme;
    UseAcrylic:   boolean;
    Acrylic:      boolean;
    Transparency: boolean;
    Unloaded:     boolean;
    GUI:          ScreenGui;

    /** Create the main window (call once) */
    CreateWindow(options: FluentWindowOptions): FluentWindow;

    /** Switch the active colour theme */
    SetTheme(theme: FluentTheme): void;

    /** Show a notification toast */
    Notify(options: FluentNotifyOptions): void;

    /** Toggle the acrylic blur effect on/off */
    ToggleAcrylic(state: boolean): void;

    /** Toggle window background transparency */
    ToggleTransparency(state: boolean): void;

    /**
     * Round `value` to `decimals` decimal places.
     * Pass `decimals = 0` for integer rounding.
     */
    Round(value: number, decimals: number): number;

    /** Destroy the entire GUI and clean up all connections */
    Destroy(): void;

    /** Execute a callback safely, shows a notification on error */
    SafeCallback(callback: Callback | undefined, ...args: unknown[]): void;

    /** Look up a lucide icon asset ID by name */
    GetIcon(iconName: string): string | undefined;
}
