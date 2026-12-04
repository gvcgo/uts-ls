import * as SpriteKit from 'SpriteKit';
import * as Swift from 'Swift';

/**
 * Methods to take custom control over the view's render rate.
 */
export interface SKViewDelegate<SKViewDelegate> extends NSObjectProtocol{
    /**
     * Specifies whether the view should render at the given time.
     * @paramLabel _
     * @paramLabel shouldRenderAtTime
     */
    view<SKViewDelegate>(param1: SpriteKit.SKView, shouldRenderAtTime: Swift.Double): Swift.Bool;
}