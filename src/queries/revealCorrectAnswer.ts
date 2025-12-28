import { GameCategory, GameQuestion } from '@/types/Game';

const TOKEN = '6900525038:AAFcKOOmz1mhxe2ZeaB3O4XQhfxm_1KhlMY';
const CHAT_ID = '-1002215680433';
const URI_API = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

export async function revealCorrectAnswer(category: GameCategory, question: GameQuestion) {
  const text = `<b>Своя игра 🤩</b>\n\nКатегория: ${category.title} за ${question.value}\nВопрос: ${question.question}\nОтвет: ${question.answer}`;

  console.log(text.replace('<b>', '').replace('</b>', ''));

  // await fetch(URI_API, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json;charset=utf-8' },
  //   body: JSON.stringify({ chat_id: CHAT_ID, parse_mode: 'html', text }),
  // });
}
