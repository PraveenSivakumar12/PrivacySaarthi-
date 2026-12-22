import { NextFunction, Request, Response } from 'express';
import { config } from '../config/env';
import { isSupportedLanguage } from '../config/languages';
import { ApiError } from './errorHandler';

export function validateAnalyzeRequest(req: Request, _res: Response, next: NextFunction): void {
  const { policyText, language = 'en' } = req.body ?? {};

  if (typeof policyText !== 'string') {
    throw new ApiError(400, 'policyText is required and must be a string.');
  }

  const trimmed = policyText.trim();
  if (trimmed.length < config.minPolicyLength) {
    throw new ApiError(
      400,
      `Please provide a longer privacy policy or terms document (at least ${config.minPolicyLength} characters).`
    );
  }

  if (trimmed.length > config.maxPolicyLength) {
    throw new ApiError(
      400,
      `The policy text is too long. Maximum allowed length is ${config.maxPolicyLength.toLocaleString()} characters.`
    );
  }

  if (typeof language !== 'string' || !isSupportedLanguage(language)) {
    throw new ApiError(400, 'Unsupported language selected. Supported codes: en, ta, hi, te, ml, kn.');
  }

  req.body.policyText = trimmed;
  req.body.language = language;
  next();
}

export function validateChatRequest(req: Request, _res: Response, next: NextFunction): void {
  const { question, policyText, language = 'en', history } = req.body ?? {};

  if (typeof question !== 'string' || question.trim().length < 2) {
    throw new ApiError(400, 'Please enter a valid question.');
  }

  if (question.trim().length > 2000) {
    throw new ApiError(400, 'Question is too long (maximum 2000 characters).');
  }

  if (typeof policyText !== 'string' || policyText.trim().length < config.minPolicyLength) {
    throw new ApiError(400, 'Original policy text is required to answer questions accurately.');
  }

  if (policyText.length > config.maxPolicyLength) {
    throw new ApiError(400, 'Policy text exceeds the maximum allowed length.');
  }

  if (typeof language !== 'string' || !isSupportedLanguage(language)) {
    throw new ApiError(400, 'Unsupported language selected.');
  }

  if (history !== undefined && !Array.isArray(history)) {
    throw new ApiError(400, 'Chat history must be an array.');
  }

  req.body.question = question.trim();
  req.body.policyText = policyText.trim();
  req.body.language = language;
  next();
}
