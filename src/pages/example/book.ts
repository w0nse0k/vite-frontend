/**
 * fetch로 책 상세 정보를 가져와서 화면에 표시하는 예제입니다.
 */
import type { Book } from "../../utils/types";

// search params (?id=xxx) 에서 id를 가져옵니다.
const params = new URLSearchParams(window.location.search);
const { id } = Object.fromEntries(params.entries());

const response = await fetch(`/api/example/books/${id}`);
if (!response.ok) {
  throw new Error(
    `${response.status} ${response.statusText}: ${await response.text()}`,
  );
}
const book = (await response.json()) as Book;
document.querySelector("#main")!.innerHTML = `
  <h3>책 상세 정보</h3>
  <ul>
    <li>번호: ${book.id}</li>
    <li>제목: ${book.title}</li>
    <li>가격: ${book.price}</li>
    <li>설명: ${book.description}</li>
    <li><img src="${book.image}" alt="${book.title}" /></li>
  </ul>`;
