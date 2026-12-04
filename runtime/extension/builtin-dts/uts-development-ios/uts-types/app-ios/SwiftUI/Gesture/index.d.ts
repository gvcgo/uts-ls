import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface Gesture<Self.Body>{
    body: Self.Body
    /**
     * @paramLabel before
     */
    sequenced<Gesture, Other>(before: Other): SwiftUI.SequenceGesture<Gesture, Other>;
    /**
     * @paramLabel with
     */
    simultaneously<Gesture, Other>(_with: Other): SwiftUI.SimultaneousGesture<Gesture, Other>;
    /**
     * @paramLabel _
     */
    onEnded<Gesture>(param1: (param0: (Self.Value))=> void): SwiftUI._EndedGesture<Gesture>;
    /**
     * @paramLabel _
     */
    onChanged<Gesture, Self.Value>(param1: (param0: (Self.Value))=> void): SwiftUI._ChangedGesture<Gesture>;
    /**
     * @paramLabel _
     */
    map<Gesture, T>(param1: (param0: (Self.Value))=> T): SwiftUI._MapGesture<Gesture, T>;
    /**
     * @paramLabel before
     */
    exclusively<Gesture, Other>(before: Other): SwiftUI.ExclusiveGesture<Gesture, Other>;
    /**
     * @paramLabel _
     * @paramLabel body
     */
    updating<Gesture, State>(param1: SwiftUI.GestureState<State>, body: (param0: [Self.Value, State, SwiftUI.Transaction])=> void): SwiftUI.GestureStateGesture<Gesture, State>;
}