import * as AppIntents from 'AppIntents';

export interface SetFocusFilterIntent<SetFocusFilterIntent> extends InstanceDisplayRepresentable, CustomLocalizedStringResourceConvertible, AppIntent, Sendable, PersistentlyIdentifiable{
    appContext: AppIntents.FocusFilterAppContext
    /**
     * @paramLabel for
     */
    appContext: AppIntents.FocusFilterAppContext
    /**
     * @paramLabel for
     */
}

export namespace SetFocusFilterIntent{
    export function suggestedFocusFilters<SetFocusFilterIntent>(_for: AppIntents.FocusFilterSuggestionContext): SetFocusFilterIntent[];
    export function suggestedFocusFilters<SetFocusFilterIntent>(_for: AppIntents.FocusFilterSuggestionContext): SetFocusFilterIntent[];
    export function invalidateFocusFilterAppContext<SetFocusFilterIntent>(): void;
    export var current: SetFocusFilterIntent
}