import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';
import * as Self from 'Self';

export interface StartWorkoutIntent<StartWorkoutIntent, Self.WorkoutStyle> extends SystemIntent, AppIntent, Sendable, PersistentlyIdentifiable, InstanceDisplayRepresentable, CustomLocalizedStringResourceConvertible{
    workoutStyle: Self.WorkoutStyle
    /**
     * @paramLabel style
     */
    constructor<StartWorkoutIntent>(style: Self.WorkoutStyle);
}

export namespace StartWorkoutIntent{
    export var suggestedWorkouts: StartWorkoutIntent[]
    export var openAppWhenRun: Swift.Bool
    export function invalidateSuggestedWorkouts<StartWorkoutIntent>(): void;
}