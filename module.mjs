// @ts-check
import { appRoot } from "@prisma/composer";
import relayEntryService from "./relay-entry/service.mjs";

export default appRoot("free-home-line", ({ provision }) => {
  provision(relayEntryService, { id: "relayentry" });
});
