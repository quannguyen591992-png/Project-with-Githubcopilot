# Hướng dẫn cấu hình bảo mật Cinema Booking Online

## Giới thiệu
Ứng dụng Cinema Booking Online hỗ trợ hai phương án cấu hình bảo mật:

1. **JWT Stateless** (mặc định): Phù hợp cho API và môi trường phát triển.
2. **Session Cookie**: Phù hợp cho ứng dụng web tích hợp với CSRF protection.

## Cách chọn cấu hình

### Phương án 1: Sử dụng JWT (mặc định)

```yaml
# application.yml hoặc dùng biến môi trường
spring:
  profiles:
    active: jwt
```

### Phương án 2: Sử dụng Session Cookie

```yaml
# application.yml hoặc dùng biến môi trường
spring:
  profiles:
    active: session
```

## Endpoint Debug

Ứng dụng hỗ trợ endpoint debug để kiểm tra thông tin xác thực:

```
GET /api/debug/whoami
```

Endpoint này trả về thông tin về:
- Người dùng hiện tại (nếu đã xác thực)
- Quyền (authorities)
- Headers
- Cookies
- URL và phương thức

## Kiểm tra cấu hình

Sử dụng script test để kiểm tra cấu hình:

```bash
# Kiểm tra cấu hình JWT
./test-jwt.sh

# Kiểm tra cấu hình Session
./test-session.sh
```

## Cách xử lý lỗi

Khi gặp lỗi xác thực (401 Unauthorized) hoặc lỗi quyền truy cập (403 Forbidden), hệ thống sẽ trả về JSON với cấu trúc sau:

```json
{
  "timestamp": "2023-10-23T10:15:30.123",
  "status": 401,  // hoặc 403
  "error": "Unauthorized",  // hoặc "Forbidden"
  "message": "Không có quyền truy cập: ...",
  "path": "/api/restricted-endpoint"
}
```

## Lưu ý

1. Khi sử dụng cấu hình JWT:
   - Gửi token JWT trong header `Authorization: Bearer <token>`
   - Không cần gửi CSRF token

2. Khi sử dụng cấu hình Session:
   - Cookie session sẽ được tự động gửi đi
   - Phải gửi CSRF token trong header `X-XSRF-TOKEN` hoặc tham số `_csrf` cho các request không an toàn (POST, PUT, DELETE)
