// helpers/salesforceHelper.js
import jsforce from 'jsforce';
import * as dotenv from 'dotenv';
dotenv.config();

export class SalesforceHelper {
  conn = new jsforce.Connection({
    loginUrl: process.env.SALESFORCE_URL
  });


  async login() {
    const username = process.env.SALESFORCE_USERNAME;
    const password = process.env.SALESFORCE_PASSWORD;
    const securityToken = process.env.SALESFORCE_SECURITY_TOKEN;

    if (!username || !password || !securityToken) {
      throw new Error('Missing Salesforce credentials in environment variables');
    }

    await this.conn.login(username, password + securityToken);
  }

  async logout(){
    await this.conn.logout();
  }

  async query(soql: string){
    return await this.conn.query(soql);
  }

  async createAccount(){
    await this.conn.sobject("Account").create({ Name : 'My Account #1' });
  }
}