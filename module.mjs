// @ts-check
import { appRoot } from "@prisma/composer";
import webService from "./service.mjs";

export default appRoot("jade", ({ provision }) => {
  provision(webService, { id: "web" });
});
