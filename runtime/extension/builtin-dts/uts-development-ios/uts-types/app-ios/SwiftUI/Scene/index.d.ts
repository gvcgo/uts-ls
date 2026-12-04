import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface Scene<Self.Body>{
    /**
     * The content and behavior of the scene.
     */
    body: Self.Body
    /**
     * @paramLabel _
     * @paramLabel action
     */
    backgroundTask<Scene, D, R>(param1: SwiftUI.BackgroundTask<D, R>, action: (param0: (D))=> R): some;
    /**
     * Removes all commands defined by the modified scene.
     */
    commandsRemoved<Scene>(): some;
    /**
     * @paramLabel content
     */
    commandsReplaced<Scene, Content>(content: (param0: void)=> Content): some;
    /**
     * @paramLabel of
     * @paramLabel perform
     */
    onChange<Scene, V>(of: V, perform: (param0: (V))=> void): some;
    /**
     * @paramLabel content
     */
    commands<Scene, Content>(content: (param0: void)=> Content): some;
    /**
     * The default store used by 
 contained within the scene and
 
its view content.
     * @paramLabel _
     */
    defaultAppStorage<Scene>(param1: Foundation.UserDefaults): some;
    /**
     * Specifies a modifier to indicate if this Scene can be used
 
when creating a new Scene for the received External Event.
     * @paramLabel matching
     */
    handlesExternalEvents<Scene>(matching: Swift.Set<Swift.String>): some;
}