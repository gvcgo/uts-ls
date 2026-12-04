export * from "./Configuration"

import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';
import * as SwiftUI from 'SwiftUI';

/**
 * A property wrapper type that retrieves entities from a Core Data persistent
 
store.
 */
export class FetchRequest<Result>{
    /**
     * The fetched results of the fetch request.
     */
    wrappedValue: SwiftUI.FetchedResults<Result>
    /**
     * A binding to the request’s mutable configuration properties.
     */
    projectedValue: SwiftUI.Binding<SwiftUI.FetchRequest>
    /**
     * Updates the fetched results.
     */
    update<Result>(): void;
    /**
     * Creates a fully configured fetch request that uses the specified
 
transaction when updating results.
     * @paramLabel entity
     * @paramLabel sortDescriptors
     * @paramLabel predicate
     * @paramLabel animation
     */
    constructor<Result>(entity: CoreData.NSEntityDescription, sortDescriptors: Foundation.NSSortDescriptor[], predicate: Foundation.NSPredicate, animation: SwiftUI.Animation);
    /**
     * Creates a fully configured fetch request that uses the specified
 
transaction when updating results.
     * @paramLabel fetchRequest
     * @paramLabel animation
     */
    constructor<Result>(fetchRequest: CoreData.NSFetchRequest<Result>, animation: SwiftUI.Animation);
    /**
     * Creates a fully configured fetch request that uses the specified
 
transaction when updating results.
     * @paramLabel fetchRequest
     * @paramLabel transaction
     */
    constructor<Result>(fetchRequest: CoreData.NSFetchRequest<Result>, transaction: SwiftUI.Transaction);
    /**
     * Creates a fully configured fetch request that uses the specified
 
transaction when updating results.
     * @paramLabel sortDescriptors
     * @paramLabel predicate
     * @paramLabel animation
     */
    constructor<Result>(sortDescriptors: Foundation.NSSortDescriptor[], predicate: Foundation.NSPredicate, animation: SwiftUI.Animation);
    /**
     * Creates a fully configured fetch request that uses the specified
 
transaction when updating results.
     * @paramLabel sortDescriptors
     * @paramLabel predicate
     * @paramLabel animation
     */
    constructor<Result>(sortDescriptors: Foundation.SortDescriptor<Result>[], predicate: Foundation.NSPredicate, animation: SwiftUI.Animation);
}