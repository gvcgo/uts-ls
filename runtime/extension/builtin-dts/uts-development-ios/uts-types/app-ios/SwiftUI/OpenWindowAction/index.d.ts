import * as Swift from 'Swift';

/**
 * An action that presents a window.
 */
export class OpenWindowAction{
    /**
     * Presents a window for the scene with the specified identifier.
     * @paramLabel value
     */
    callAsFunction<D>(value: D): void;
    /**
     * Presents a window for the scene with the specified identifier.
     * @paramLabel id
     */
    callAsFunction(id: Swift.String): void;
    /**
     * Presents a window for the scene with the specified identifier.
     * @paramLabel id
     * @paramLabel value
     */
    callAsFunction<D>(id: Swift.String, value: D): void;
}