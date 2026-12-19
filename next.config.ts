import type { NextConfig } from "next";
import { value } from "./config-helper";

const config: NextConfig = { env: { V: String(value) } };
export default config;
