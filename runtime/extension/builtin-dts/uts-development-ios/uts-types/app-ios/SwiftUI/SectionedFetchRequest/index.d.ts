export * from "./Configuration"

import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A property wrapper type that retrieves entities, grouped into sections,
 
from a Core Data persistent store.
 */
export class SectionedFetchRequest<SectionIdentifier, Result>{
    /**
     * The fetched results of the fetch request.
     */
    wrappedValue: SwiftUI.SectionedFetchResults<SectionIdentifier, Result>
    /**
     * A binding to the request’s mutable configuration properties.
     */
    projectedValue: SwiftUI.Binding<SwiftUI.SectionedFetchRequest>
    /**
     * Updates the fetched results.
     */
    update<SectionIdentifier, Result>(): void;
    /**
     * Creates a fully configured sectioned fetch request that uses the
 
specified transaction when updating results.
     * @paramLabel entity
     * @paramLabel sectionIdentifier
     * @paramLabel sortDescriptors
     * @paramLabel predicate
     * @paramLabel animation
     */
    constructor<SectionIdentifier, Result>(entity: CoreData.NSEntityDescription, sectionIdentifier: Swift.KeyPath<Result, SectionIdentifier>, sortDescriptors: Foundation.NSSortDescriptor[], predicate: Foundation.NSPredicate, animation: SwiftUI.Animation);
    /**
     * Creates a fully configured sectioned fetch request that uses the
 
specified transaction when updating results.
     * @paramLabel fetchRequest
     * @paramLabel sectionIdentifier
     * @paramLabel animation
     */
    constructor<SectionIdentifier, Result>(fetchRequest: CoreData.NSFetchRequest<Result>, sectionIdentifier: Swift.KeyPath<Result, SectionIdentifier>, animation: SwiftUI.Animation);
    /**
     * Creates a fully configured sectioned fetch request that uses the
 
specified transaction when updating results.
     * @paramLabel fetchRequest
     * @paramLabel sectionIdentifier
     * @paramLabel transaction
     */
    constructor<SectionIdentifier, Result>(fetchRequest: CoreData.NSFetchRequest<Result>, sectionIdentifier: Swift.KeyPath<Result, SectionIdentifier>, transaction: SwiftUI.Transaction);
    /**
     * Creates a fully configured sectioned fetch request that uses the
 
specified transaction when updating results.
     * @paramLabel sectionIdentifier
     * @paramLabel sortDescriptors
     * @paramLabel predicate
     * @paramLabel animation
     */
    constructor<SectionIdentifier, Result>(sectionIdentifier: Swift.KeyPath<Result, SectionIdentifier>, sortDescriptors: Foundation.NSSortDescriptor[], predicate: Foundation.NSPredicate, animation: SwiftUI.Animation);
    /**
     * Creates a fully configured sectioned fetch request that uses the
 
specified transaction when updating results.
     * @paramLabel sectionIdentifier
     * @paramLabel sortDescriptors
     * @paramLabel predicate
     * @paramLabel animation
     */
    constructor<SectionIdentifier, Result>(sectionIdentifier: Swift.KeyPath<Result, SectionIdentifier>, sortDescriptors: Foundation.SortDescriptor<Result>[], predicate: Foundation.NSPredicate, animation: SwiftUI.Animation);
}