import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class IntentPrediction<Intent, T>{
    /**
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = ()>(displayRepresentation: (param0: void)=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = Swift.KeyPath<Intent, V0, P0>(parameters: T, displayRepresentation: (param0: (V0))=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, P0, P1, K0, K1>(parameters: T, displayRepresentation: (param0: [V0, V1])=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, V2, P0, P1, P2, K0, K1, K2>(parameters: T, displayRepresentation: (param0: [V0, V1, V2])=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, V2, V3, P0, P1, P2, P3, K0, K1, K2, K3>(parameters: T, displayRepresentation: (param0: [V0, V1, V2, V3])=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, V2, V3, V4, P0, P1, P2, P3, P4, K0, K1, K2, K3, K4>(parameters: T, displayRepresentation: (param0: [V0, V1, V2, V3, V4])=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, V2, V3, V4, V5, P0, P1, P2, P3, P4, P5, K0, K1, K2, K3, K4, K5>(parameters: T, displayRepresentation: (param0: [V0, V1, V2, V3, V4, V5])=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, V2, V3, V4, V5, V6, P0, P1, P2, P3, P4, P5, P6, K0, K1, K2, K3, K4, K5, K6>(parameters: T, displayRepresentation: (param0: [V0, V1, V2, V3, V4, V5, V6])=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, V2, V3, V4, V5, V6, V7, P0, P1, P2, P3, P4, P5, P6, P7, K0, K1, K2, K3, K4, K5, K6, K7>(parameters: T, displayRepresentation: (param0: [V0, V1, V2, V3, V4, V5, V6, V7])=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, V2, V3, V4, V5, V6, V7, V8, P0, P1, P2, P3, P4, P5, P6, P7, P8, K0, K1, K2, K3, K4, K5, K6, K7, K8>(parameters: T, displayRepresentation: (param0: [V0, V1, V2, V3, V4, V5, V6, V7, V8])=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, V2, V3, V4, V5, V6, V7, V8, V9, P0, P1, P2, P3, P4, P5, P6, P7, P8, P9, K0, K1, K2, K3, K4, K5, K6, K7, K8, K9>(parameters: T, displayRepresentation: (param0: [V0, V1, V2, V3, V4, V5, V6, V7, V8, V9])=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, V2, V3, V4, V5, V6, V7, V8, V9, V10, P0, P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, K0, K1, K2, K3, K4, K5, K6, K7, K8, K9, K10>(parameters: T, displayRepresentation: (param0: [V0, V1, V2, V3, V4, V5, V6, V7, V8, V9, V10])=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, V2, V3, V4, V5, V6, V7, V8, V9, V10, V11, P0, P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, K0, K1, K2, K3, K4, K5, K6, K7, K8, K9, K10, K11>(parameters: T, displayRepresentation: (param0: [V0, V1, V2, V3, V4, V5, V6, V7, V8, V9, V10, V11])=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, V2, V3, V4, V5, V6, V7, V8, V9, V10, V11, V12, P0, P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12, K0, K1, K2, K3, K4, K5, K6, K7, K8, K9, K10, K11, K12>(parameters: T, displayRepresentation: (param0: [V0, V1, V2, V3, V4, V5, V6, V7, V8, V9, V10, V11, V12])=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, V2, V3, V4, V5, V6, V7, V8, V9, V10, V11, V12, V13, P0, P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12, P13, K0, K1, K2, K3, K4, K5, K6, K7, K8, K9, K10, K11, K12, K13>(parameters: T, displayRepresentation: (param0: [V0, V1, V2, V3, V4, V5, V6, V7, V8, V9, V10, V11, V12, V13])=> AppIntents.DisplayRepresentation);
    /**
     * @paramLabel parameters
     * @paramLabel displayRepresentation
     */
    constructor<Intent, T = (K0, V0, V1, V2, V3, V4, V5, V6, V7, V8, V9, V10, V11, V12, V13, V14, P0, P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12, P13, P14, K0, K1, K2, K3, K4, K5, K6, K7, K8, K9, K10, K11, K12, K13, K14>(parameters: T, displayRepresentation: (param0: [V0, V1, V2, V3, V4, V5, V6, V7, V8, V9, V10, V11, V12, V13, V14])=> AppIntents.DisplayRepresentation);
}