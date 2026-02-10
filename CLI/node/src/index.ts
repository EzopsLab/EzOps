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

program.parse(process.argv);
