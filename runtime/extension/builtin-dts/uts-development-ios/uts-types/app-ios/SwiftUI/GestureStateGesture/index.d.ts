import * as Base from 'Base';
import * as SwiftUI from 'SwiftUI';

export class GestureStateGesture<Base, State>{
    base: Base
    state: SwiftUI.GestureState<State>
    body: (param0: [Base.Value, State, SwiftUI.Transaction])=> void
    /**
     * @paramLabel base
     * @paramLabel state
     * @paramLabel body
     */
    constructor<Base, State>(base: Base, state: SwiftUI.GestureState<State>, body: (param0: [Base.Value, State, SwiftUI.Transaction])=> void);
}