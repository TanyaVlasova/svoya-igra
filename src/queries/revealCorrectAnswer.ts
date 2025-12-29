import { GameCategory, GameQuestion } from '@/types/Game';

const TOKEN = '6900525038:AAFcKOOmz1mhxe2ZeaB3O4XQhfxm_1KhlMY';
const CHAT_ID = '-1002215680433';
const URI_API = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

export async function revealCorrectAnswer(category: GameCategory, question: GameQuestion) {
  // const text = `<b>Своя игра 🤩</b>\n\nКатегория: ${category.title} за ${question.value}\nВопрос: ${question.question}\nОтвет: ${question.answer}`;

  let text: string;
  switch (question.type) {
    case 'text':
      text = `<b>Своя игра 🤩</b>\n\nКатегория: ${category.title} за ${question.value}\nВопрос: ${question.question}\nОтвет: ${question.answer}`;
      break;
    case 'image':
      text = `<b>Своя игра 🤩</b>\n\nКатегория: ${category.title} за ${question.value}\nВопрос-картинка: ${question.question}\nОтвет: ${question.answer}`;
      break;
    case 'music':
      text = `<b>Своя игра 🤩</b>\n\nКатегория: ${category.title} за ${question.value}\nМузыкальный вопрос: ${question.question}\nОтвет: ${question.answer}`;
      break;
    case 'modifier':
      text = `<b>Своя игра 🤩</b>\n\nКатегория: ${category.title} за ${question.value}\nМодификатор: ${question.text}`;
      break;
  }

  const cleanText = text.replace(/<[^>]*>/g, '');

  console.log(cleanText);

  // await fetch(URI_API, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json;charset=utf-8' },
  //   body: JSON.stringify({ chat_id: CHAT_ID, parse_mode: 'html', text }),
  // });
}
