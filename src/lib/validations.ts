import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Họ tên phải có ít nhất 2 ký tự'),
  email: z.string().email('Email không hợp lệ'),
  phone: z.string().optional(),
  subject: z.string().min(5, 'Tiêu đề phải có ít nhất 5 ký tự'),
  message: z.string().min(10, 'Nội dung phải có ít nhất 10 ký tự'),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const checkoutFormSchema = z.object({
  customer_name: z.string().min(2, 'Họ tên phải có ít nhất 2 ký tự'),
  customer_phone: z
    .string()
    .regex(/^(0[0-9]{9,10})$/, 'Số điện thoại không hợp lệ (VD: 0912345678)'),
  customer_email: z.string().email('Email không hợp lệ'),
  shipping_address: z.string().min(10, 'Vui lòng nhập địa chỉ đầy đủ'),
  shipping_district: z.string().optional(),
  shipping_city: z.string().min(2, 'Vui lòng chọn tỉnh/thành phố'),
  payment_method: z.enum(['cod', 'bank_transfer'], {
    required_error: 'Vui lòng chọn phương thức thanh toán',
  }),
  note: z.string().optional(),
});

export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;

export const loginFormSchema = z.object({
  email: z.string().email('Email không hợp lệ'),
  password: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
});

export type LoginFormData = z.infer<typeof loginFormSchema>;

export const registerFormSchema = z
  .object({
    full_name: z.string().min(2, 'Họ tên phải có ít nhất 2 ký tự'),
    email: z.string().email('Email không hợp lệ'),
    phone: z
      .string()
      .regex(/^(0[0-9]{9,10})$/, 'Số điện thoại không hợp lệ')
      .optional()
      .or(z.literal('')),
    password: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Mật khẩu xác nhận không khớp',
    path: ['confirmPassword'],
  });

export type RegisterFormData = z.infer<typeof registerFormSchema>;

export const activationCodeSchema = z.object({
  code: z
    .string()
    .trim()
    .transform((val) => val.toUpperCase())
    .pipe(
      z
        .string()
        .min(4, 'Mã kích hoạt phải có ít nhất 4 ký tự')
        .max(24, 'Mã kích hoạt không hợp lệ')
        .regex(/^[A-Z0-9-]+$/, 'Mã kích hoạt chỉ chứa chữ cái, số và dấu gạch ngang')
    ),
});

export type ActivationCodeData = z.infer<typeof activationCodeSchema>;

export const answerSchema = z.object({
  answer: z.string().trim().min(1, 'Vui lòng nhập đáp án'),
});

export type AnswerData = z.infer<typeof answerSchema>;

export const gameSubmitSchema = z.object({
  session_id: z.string().min(1, 'Thiếu mã phiên chơi'),
  puzzle_id: z.string().min(1, 'Thiếu mã câu đố'),
  answer: z.string().trim().min(1, 'Vui lòng nhập đáp án'),
});

export type GameSubmitData = z.infer<typeof gameSubmitSchema>;

export const reviewFormSchema = z.object({
  rating: z.number().min(1, 'Vui lòng chọn số sao').max(5),
  content: z.string().min(10, 'Nội dung đánh giá phải có ít nhất 10 ký tự'),
  reviewer_name: z.string().min(2, 'Vui lòng nhập tên của bạn'),
  title: z.string().optional(),
  reviewer_email: z.string().email('Email không hợp lệ').optional().or(z.literal('')),
  route_name: z.string().optional(),
});

export type ReviewFormData = z.infer<typeof reviewFormSchema>;
