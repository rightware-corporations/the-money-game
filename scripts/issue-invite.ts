import {issueInvite,closeDatabase} from '../packages/server/src/modules/identity/session.ts';
if(process.env.TMG_OPERATOR_INVITE!=='1'||!process.stdout.isTTY){console.error('Operator-only interactive invocation required.');process.exit(1);}
const userId=process.argv[2];
if(!userId||!/^[-0-9a-f]{36}$/i.test(userId)){console.error('Provide existing user UUID.');process.exit(1);}
try{const token=await issueInvite(userId);if(!token){console.error('No active account found.');process.exitCode=1;}else console.log(token);}catch{console.error('Invite issuance failed.');process.exitCode=1;}finally{await closeDatabase();}
