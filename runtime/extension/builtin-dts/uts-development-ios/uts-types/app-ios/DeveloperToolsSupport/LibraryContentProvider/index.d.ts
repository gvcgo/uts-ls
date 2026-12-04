import * as Self from 'Self';
import * as DeveloperToolsSupport from 'DeveloperToolsSupport';

export interface LibraryContentProvider{
    /**
     * The SwiftUI views that you want to add to the Xcode library.
     */
    views: DeveloperToolsSupport.LibraryItem[]
    /**
     * Indicates a collection of SwiftUI view modifiers to add to the Xcode
 
library.
     * @paramLabel base
     */
    modifiers<LibraryContentProvider>(base: Self.ModifierBase): DeveloperToolsSupport.LibraryItem[];
    /**
     * The SwiftUI views that you want to add to the Xcode library.
     */
    views: DeveloperToolsSupport.LibraryItem[]
    /**
     * Indicates a collection of SwiftUI view modifiers to add to the Xcode
 
library.
     * @paramLabel base
     */
    modifiers<LibraryContentProvider>(base: Self.ModifierBase): DeveloperToolsSupport.LibraryItem[];
}