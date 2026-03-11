import type { ResolvedAgentAccount } from "../../types/index.js";
import {
  downloadMedia as downloadLegacyMedia,
  getAccessToken as getLegacyAccessToken,
  getKfAccessToken,
  getKfMessageList,
  sendKfText,
  sendMedia as sendLegacyMedia,
  sendText as sendLegacyText,
} from "./core.js";

export async function getAgentApiAccessToken(agent: ResolvedAgentAccount): Promise<string> {
  return getLegacyAccessToken(agent);
}

export async function sendAgentApiText(params: {
  agent: ResolvedAgentAccount;
  toUser?: string;
  toParty?: string;
  toTag?: string;
  chatId?: string;
  text: string;
}): Promise<void> {
  await sendLegacyText(params);
}

export async function sendAgentApiMedia(params: {
  agent: ResolvedAgentAccount;
  toUser?: string;
  toParty?: string;
  toTag?: string;
  chatId?: string;
  mediaId: string;
  mediaType: "image" | "voice" | "video" | "file";
  title?: string;
  description?: string;
}): Promise<void> {
  await sendLegacyMedia(params);
}

export async function downloadAgentApiMedia(params: {
  agent: ResolvedAgentAccount;
  mediaId: string;
  maxBytes?: number;
}): Promise<{ buffer: Buffer; contentType: string; filename?: string }> {
  return downloadLegacyMedia(params);
}

// ========== 微信客服 API ==========

export async function getKfApiAccessToken(agent: ResolvedAgentAccount): Promise<string> {
  return getKfAccessToken(agent);
}

export async function getKfMessages(params: {
  agent: ResolvedAgentAccount;
  openKfId: string;
  accessToken: string;
  eventToken?: string;
  cursor?: string;
  limit?: number;
}): Promise<{
  msgList: Array<{
    msgId: string;
    openKfId: string;
    externalUserId: string;
    sendTime: number;
    origin: number;
    servicerUserId?: string;
    msgType: string;
    content?: string;
    mediaId?: string;
  }>;
  nextCursor?: string;
  hasMore: number;
}> {
  return getKfMessageList(params);
}

export async function sendKfMessage(params: {
  agent: ResolvedAgentAccount;
  accessToken: string;
  openKfId: string;
  openUserId: string;
  text: string;
}): Promise<{ msgId: string }> {
  return sendKfText(params);
}
