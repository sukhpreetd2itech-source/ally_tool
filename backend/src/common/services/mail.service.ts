import { Injectable, Logger } from '@nestjs/common';

export interface MailOptions {
  to: string;
  subject: string;
  body: string;
}

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  async sendMail(options: MailOptions): Promise<void> {
    this.logger.log(
      `[DEV MAIL] To: ${options.to} | Subject: ${options.subject}\n${options.body}`,
    );
  }

  async sendOtp(email: string, otp: string, purpose: string): Promise<void> {
    await this.sendMail({
      to: email,
      subject: `Your verification code - ${purpose}`,
      body: `Your OTP code is: ${otp}\n\nThis code expires in a few minutes.`,
    });
  }
}
