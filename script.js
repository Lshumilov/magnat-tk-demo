const form=document.querySelector('#request-form');
const output=document.querySelector('#request-output');
const requestText=document.querySelector('#request-text');
const status=document.querySelector('#copy-status');
form.addEventListener('submit',async event=>{
  event.preventDefault();
  const origin=form.elements.origin.value.trim();
  const destination=form.elements.destination.value.trim();
  const cargo=form.elements.cargo.value.trim();
  if(!origin||!destination||!cargo){status.textContent='Укажите маршрут и груз.';return}
  const size=form.elements.size.value.trim();
  const date=form.elements.date.value.trim();
  const comment=form.elements.comment.value.trim();
  const lines=['Здравствуйте! Хочу обсудить автомобильную перевозку.',`Откуда: ${origin}`,`Куда: ${destination}`,`Груз: ${cargo}`];
  if(size)lines.push(`Вес или объём: ${size}`);
  if(date)lines.push(`Желаемая дата: ${date}`);
  if(comment)lines.push(`Дополнительные условия: ${comment}`);
  lines.push('Подскажите, пожалуйста, возможна ли перевозка и как рассчитывается стоимость?');
  requestText.value=lines.join('\n');output.hidden=false;
  try{await navigator.clipboard.writeText(requestText.value);status.textContent='Заявка скопирована. Позвоните в компанию для обсуждения.'}
  catch{status.textContent='Заявка готова. Скопируйте текст из поля ниже.';requestText.focus();requestText.select()}
});
