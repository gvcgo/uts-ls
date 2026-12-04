export * from "./Attribution"
export * from "./PrivacyContext"
export * from "./ProtocolStack"
export * from "./ExpiredDNSBehavior"
export * from "./MultipathServiceType"
export * from "./ServiceClass"

import * as Network from 'Network';
import * as Swift from 'Swift';

/**
 * An object that stores the protocols to use for connections, options for sending data, and network path constraints.
 */
export class NWParameters{
    /**
     * A summarized description of the parameters.
     */
    debugDescription: Swift.String
    /**
     * Initializes parameters for connections and listeners using a custom IP protocol.
     * @paramLabel tls
     * @paramLabel tcp
     */
    constructor(tls: Network.NWProtocolTLS.Options, tcp: Network.NWProtocolTCP.Options);
    /**
     * Initializes parameters for connections and listeners using a custom IP protocol.
     * @paramLabel dtls
     * @paramLabel udp
     */
    constructor(dtls: Network.NWProtocolTLS.Options, udp: Network.NWProtocolUDP.Options);
    /**
     * Initializes parameters for connections and listeners using a custom IP protocol.
     * @paramLabel quic
     */
    constructor(quic: Network.NWProtocolQUIC.Options);
    /**
     * Initializes parameters for connections and listeners using a custom IP protocol.
     */
    constructor();
    /**
     * The default parameters for connecting with other, local devices that are running your app.
     */
    static applicationService: Network.NWParameters
    /**
     * Returns a set of default parameters for connections and listeners that use QUIC, with a set of supported Application-Layer Protocol Negotiation values.
     * @paramLabel alpn
     */
    static quic(alpn: Swift.String[]): Network.NWParameters;
    /**
     * Returns a set of default parameters for connections and listeners that use QUIC datagrams, with a set of supported Application-Layer Protocol Negotiation values.
     * @paramLabel alpn
     */
    static quicDatagram(alpn: Swift.String[]): Network.NWParameters;
    /**
     * A set of default parameters for connections and listeners that use TLS and TCP.
     */
    static tls: Network.NWParameters
    /**
     * A set of default parameters for connections and listeners that use DTLS and UDP.
     */
    static dtls: Network.NWParameters
    /**
     * A set of default parameters for connections and listeners that use TCP.
     */
    static tcp: Network.NWParameters
    /**
     * A set of default parameters for connections and listeners that use UDP.
     */
    static udp: Network.NWParameters
    /**
     * A specific interface to require on connections, listeners, and browsers.
     */
    requiredInterface: Network.NWInterface
    /**
     * An interface type to require on connections and listeners.
     */
    requiredInterfaceType: Network.NWInterface.InterfaceType
    /**
     * A list of specific interfaces that connections and listeners will not use.
     */
    prohibitedInterfaces: Network.NWInterface[]
    /**
     * A list of interface types that connections, listeners, and browsers will not use.
     */
    prohibitedInterfaceTypes: Network.NWInterface.InterfaceType[]
    /**
     * A Boolean that prevents connections, listeners, and browsers from using network paths marked as expensive.
     */
    prohibitExpensivePaths: Swift.Bool
    /**
     * A Boolean that prevents connections, listeners, and browsers from using network paths marked as constrained by Low Data Mode.
     */
    prohibitConstrainedPaths: Swift.Bool
    /**
     * A Boolean that indicates that connections should ignore proxies when they are enabled on the system.
     */
    preferNoProxies: Swift.Bool
    /**
     * A specific local IP address and port to use for connections and listeners.
     */
    requiredLocalEndpoint: Network.NWEndpoint
    /**
     * A Boolean that allows reusing local addresses and ports across connections.
     */
    allowLocalEndpointReuse: Swift.Bool
    /**
     * A Boolean that restricts listeners to only accepting connections from the local link.
     */
    acceptLocalOnly: Swift.Bool
    /**
     * A Boolean that enables peer-to-peer link technologies for connections and listeners.
     */
    includePeerToPeer: Swift.Bool
    /**
     * A Boolean value that determines whether a connection requires DNSSEC validation when resolving endpoints.
     */
    requiresDNSSECValidation: Swift.Bool
    /**
     * A level of service quality for connections to use.
     */
    serviceClass: Network.NWParameters.ServiceClass
    /**
     * An option to allow connections to use multipath protocols.
     */
    multipathServiceType: Network.NWParameters.MultipathServiceType
    /**
     * A Boolean that enables sending application data with protocol handshakes.
     */
    allowFastOpen: Swift.Bool
    /**
     * A behavior that defines how expired DNS answers will be used.
     */
    expiredDNSBehavior: Network.NWParameters.ExpiredDNSBehavior
    /**
     * The protocol stack used by connections and listeners.
     */
    defaultProtocolStack: Network.NWParameters.ProtocolStack
    /**
     * Associates a privacy context with any connections or listeners that use the parameters.
     * @paramLabel _
     */
    setPrivacyContext(param1: Network.NWParameters.PrivacyContext): void;
    /**
     * Performs a deep copy of a parameters object.
     */
    copy(): Network.NWParameters;
    attribution: Network.NWParameters.Attribution
}