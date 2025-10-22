# DynamoDB Web App

Ứng dụng web Node.js đơn giản để hiển thị dữ liệu từ DynamoDB.

## Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

2. Cấu hình biến môi trường:
- Sao chép `.env.example` thành `.env`
- Điền thông tin AWS credentials và tên bảng DynamoDB

3. Chạy ứng dụng:
```bash
npm start
```

## Sử dụng

- Truy cập `http://localhost:3000` để xem giao diện web
- API endpoint: `http://localhost:3000/api/data` để lấy dữ liệu JSON

## Cấu hình AWS

Đảm bảo AWS credentials có quyền truy cập DynamoDB:
- `dynamodb:Scan`
- `dynamodb:Query` (nếu cần)