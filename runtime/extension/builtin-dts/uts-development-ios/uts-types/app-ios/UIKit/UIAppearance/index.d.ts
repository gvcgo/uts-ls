import * as UIKit from 'UIKit';

/**
 * A collection of methods that gives you access to the appearance proxy for a class.
 */
export interface UIAppearance<UIAppearance> extends NSObjectProtocol{
    /**
     * Returns the appearance proxy for the object when it’s contained in the hierarchy the specified classes describe and has the specified trait collection.
     */
    /**
     * Returns the appearance proxy for the object when it’s contained in the hierarchy the specified classes describe and has the specified trait collection.
     * @paramLabel whenContainedInInstancesOf
     */
    /**
     * Returns the appearance proxy for the object when it’s contained in the hierarchy the specified classes describe and has the specified trait collection.
     * @paramLabel for
     */
    /**
     * Returns the appearance proxy for the object when it’s contained in the hierarchy the specified classes describe and has the specified trait collection.
     * @paramLabel for
     * @paramLabel whenContainedInInstancesOf
     */
}

export namespace UIAppearance{
    export function appearance<UIAppearance>(): UIAppearance;
    export function appearance<UIAppearance>(whenContainedInInstancesOf: UIKit.UIAppearanceContainer.Type[]): UIAppearance;
    export function appearance<UIAppearance>(_for: UIKit.UITraitCollection): UIAppearance;
    export function appearance<UIAppearance>(_for: UIKit.UITraitCollection, whenContainedInInstancesOf: UIKit.UIAppearanceContainer.Type[]): UIAppearance;
}