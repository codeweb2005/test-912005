const AWS = require('aws-sdk');
require('dotenv').config();

AWS.config.update({
  region: process.env.AWS_REGION,
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

const dynamodb = new AWS.DynamoDB();

const params = {
  TableName: process.env.DYNAMODB_TABLE,
  KeySchema: [
    { AttributeName: 'EmployeeID', KeyType: 'HASH' }
  ],
  AttributeDefinitions: [
    { AttributeName: 'EmployeeID', AttributeType: 'S' }
  ],
  BillingMode: 'PAY_PER_REQUEST'
};

async function createTable() {
  try {
    const result = await dynamodb.createTable(params).promise();
    console.log('Bảng đã được tạo:', result.TableDescription.TableName);
    
    // Thêm dữ liệu mẫu
    await addSampleData();
  } catch (error) {
    if (error.code === 'ResourceInUseException') {
      console.log('Bảng đã tồn tại, thêm dữ liệu mẫu...');
      await addSampleData();
    } else {
      console.error('Lỗi tạo bảng:', error);
    }
  }
}

async function addSampleData() {
  const docClient = new AWS.DynamoDB.DocumentClient();
  
  const items = [
    { EmployeeID: 'EMP001', Name: 'Nguyễn Văn A', Department: 'IT', Salary: 15000000 },
    { EmployeeID: 'EMP002', Name: 'Trần Thị B', Department: 'HR', Salary: 12000000 },
    { EmployeeID: 'EMP003', Name: 'Lê Văn C', Department: 'Finance', Salary: 18000000 }
  ];

  for (const item of items) {
    try {
      await docClient.put({
        TableName: process.env.DYNAMODB_TABLE,
        Item: item
      }).promise();
      console.log('Đã thêm:', item.Name);
    } catch (error) {
      console.error('Lỗi thêm dữ liệu:', error);
    }
  }
}

createTable();