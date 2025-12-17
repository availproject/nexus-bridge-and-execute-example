import { NexusSDK } from "@avail-project/nexus-core";
import { Environment } from "@avail-project/ca-common";

const nexus = new NexusSDK({
  network: {
    // @ts-expect-error prop not defined but required
    COSMOS_WS_URL: 'wss://debugnet.availproject.org:26650/websocket',
    COSMOS_REST_URL: 'https://debugnet.availproject.org',
    COSMOS_RPC_URL: 'https://debugnet.availproject.org:26650',
    COSMOS_GRPC_URL: 'https://debugnet.availproject.org/grpc-web/',
    INTENT_EXPLORER_URL: 'https://explorer.nexus-cerise.availproject.org', // ??
    NETWORK_HINT: Environment.CERISE,
    VSC_BASE_URL: 'https://vsc-debugnet.availproject.org',
    VSC_WS_URL: 'wss://vsc-debugnet.availproject.org',
  },
  debug: true,
});

console.debug("Using debugnet config")

console.debug("Nexus Instance", nexus);

export default nexus;
