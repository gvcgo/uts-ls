export * from "./Index"

import * as GameController from 'GameController';

export class GCPhysicalInputElementCollection<T>{
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: GameController.GCPhysicalInputElementCollection
    /**
     * The position of the last element in a nonempty collection.
     */
    endIndex: GameController.GCPhysicalInputElementCollection
    /**
     * Returns the first index where the specified value appears in the collection.
     * @paramLabel after
     */
    index<T>(after: GameController.GCPhysicalInputElementCollection): GameController.GCPhysicalInputElementCollection;
}