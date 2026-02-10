#!/usr/bin/env node

import {Command} from "commander"
import axios from "axios";

const program = new Command();

program
  .name("devopsgenie")
  .description("DevOps Genie CLI")
  .version("0.1.0");

program
  .command("ping")
  .description("Check backend connection")
  .action(async () => {
    try {
      const response = await axios.get("http://localhost:8000/ping");
      console.log("Backend says:", response.data);
    } catch (error) {
      console.error("Failed to connect to backend");
    }
  });

program
  .command("containerize")
  .description("Containerize a backend service")
  .requiredOption("--p <path>", "Path to backend directory")
  .action(async (options) => {
    const payload = {
      source: "cli",
      type: "structured",
      command: "containerize",
      path: options.path,
    };

    try {
      const response = await axios.post(
        "http://localhost:8000/execute",
        payload
      );

      console.dir(response.data, { depth: null });
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Error in containerize:", error.message);
      } else {
        console.error("Unknown error in containerize:", error);
      }
    }
  });


  program
  .command("run")
  .description("Run a natural language instruction")
  .argument("<instruction>", "Instruction to execute")
  .action(async (instruction: string) => {
    const payload = {
      source: "cli",
      type: "nlp",
      instruction,
    };

    try {
      const response = await axios.post(
        "http://localhost:8000/execute",
        payload
      );

      console.dir(response.data, { depth: null });
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Error in run:", error.message);
      } else {
        console.error("Unknown error in run:", error);
      }
    }
  });

program
  .command("status")
  .description("Get system status")
  .action(async () => {
    const payload = {
      source: "cli",
      type: "system",
      command: "status",
    };

    try {
      // const response = await axios.post(
      //   "",
      //   payload
      // );

      //const { status, last_command, timestamp } = response.data;

      //console.log("System Status:", status);
      //console.log("Last Command:", last_command);


      console.log("System Status:", "ok");
      console.log("Last Command:", "Blank for now");

    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Error fetching status:", error.message);
      } else {
        console.error("Unknown error fetching status:", error);
      }
    }
  });








program.parse(process.argv);
