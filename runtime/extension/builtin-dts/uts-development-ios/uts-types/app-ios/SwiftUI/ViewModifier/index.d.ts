import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface ViewModifier<Self.Body>{
    /**
     * Gets the current body of the caller.
     * @paramLabel content
     */
    body<ViewModifier>(content: SwiftUI._ViewModifier_Content<ViewModifier>): Self.Body;
    /**
     * Gets the current body of the caller.
     * @paramLabel content
     */
    body<ViewModifier>(content: SwiftUI._ViewModifier_Content<ViewModifier>): Self.Body;
    /**
     * @paramLabel _
     */
    concat<ViewModifier, T>(param1: T): SwiftUI.ModifiedContent<ViewModifier, T>;
    /**
     * Returns a new version of the modifier that will apply the
 
transaction mutation function 
 to all transactions
 
within the modifier.
     * @paramLabel _
     */
    transaction<ViewModifier>(param1: (param0: (SwiftUI.Transaction))=> void): some;
    /**
     * Returns a new version of the modifier that will apply
 
 to all animatable values within the modifier.
     * @paramLabel _
     */
    animation<ViewModifier>(param1: SwiftUI.Animation): some;
}