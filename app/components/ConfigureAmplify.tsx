// "use client";

import { Amplify } from "aws-amplify";

import awsconfig from "../aws-exports";

const ConfigureAmplifyClientSide = () => {
    Amplify.configure(awsconfig);
};

export default ConfigureAmplifyClientSide;