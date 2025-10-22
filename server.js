const express = require('express');
const AWS = require('aws-sdk');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình AWS
AWS.config.update({
  region: process.env.AWS_REGION || 'us-east-1',
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

const dynamodb = new AWS.DynamoDB.DocumentClient();

// Cấu hình view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));

// Route chính
app.get('/', async (req, res) => {
  try {
    const tableName = process.env.DYNAMODB_TABLE;
    if (!tableName) {
      throw new Error('DYNAMODB_TABLE không được cấu hình trong .env');
    }
    
    const params = { TableName: tableName };
    const result = await dynamodb.scan(params).promise();
    res.render('index', { data: result.Items });
  } catch (error) {
    console.error('Error:', error);
    let errorMsg = error.message;
    if (error.code === 'ResourceNotFoundException') {
      errorMsg = `Bảng '${process.env.DYNAMODB_TABLE}' không tồn tại. Chạy 'node create-table.js' để tạo bảng.`;
    }
    res.render('index', { data: [], error: errorMsg });
  }
});

// API endpoint để lấy dữ liệu
app.get('/api/data', async (req, res) => {
  try {
    const tableName = process.env.DYNAMODB_TABLE;
    if (!tableName) {
      return res.status(500).json({ error: 'DYNAMODB_TABLE không được cấu hình' });
    }
    
    const params = { TableName: tableName };
    const result = await dynamodb.scan(params).promise();
    res.json(result.Items);
  } catch (error) {
    let errorMsg = error.message;
    if (error.code === 'ResourceNotFoundException') {
      errorMsg = `Bảng '${process.env.DYNAMODB_TABLE}' không tồn tại`;
    }
    res.status(500).json({ error: errorMsg });
  }
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});