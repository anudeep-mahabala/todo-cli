import { Command } from "commander";
import fs from "fs";

const program = new Command();

import { createFunction } from "./routers/create.js";
import { deleteFunction } from "./routers/delete.js";
import { updateFunction } from "./routers/update.js";

program
  .name("todo")
  .description("Your own customizable todo application")
  .version("1.0.0");

program
  .command("create")
  .description("To add or create a todo to the list")
  .argument("<todo>", "the todo element")
  .action((todo) => createFunction(todo));

program
  .command("delete")
  .description("To delete the given todo from the list")
  .argument("<todo>", "the todo element")
  .action((todo) => deleteFunction(todo));

program
  .command("update")
  .description("TO update the excisting todo element")
  .argument("<todo>", "the old todo name")
  .argument("<newtodo>", "the new todo that need to be changed")
  .action((todo, newtodo) => updateFunction(todo, newtodo));
program.parse();
