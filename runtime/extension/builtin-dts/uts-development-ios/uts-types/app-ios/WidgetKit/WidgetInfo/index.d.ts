import * as Swift from 'Swift';
import * as WidgetKit from 'WidgetKit';
import * as Intents from 'Intents';

/**
 * A structure that contains information about user-configured widgets.
 */
export class WidgetInfo{
    /**
     * A SiriKit intent that contains user-edited values.
     */
    configuration: Intents.INIntent
    /**
     * The size of the widget: small, medium, or large.
     */
    family: WidgetKit.WidgetFamily
    /**
     * The string specified during creation of the widget’s configuration.
     */
    kind: Swift.String
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: WidgetKit.WidgetInfo
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
}