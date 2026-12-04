import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface EnvironmentalModifier<EnvironmentalModifier, Self.ResolvedModifier> extends ViewModifier{
    /**
     * Resolve to a concrete modifier in the given 
.
     * @paramLabel in
     */
    resolve<EnvironmentalModifier>(_in: SwiftUI.EnvironmentValues): Self.ResolvedModifier;
}