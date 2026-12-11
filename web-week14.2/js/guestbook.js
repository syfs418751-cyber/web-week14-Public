const form = document.querySelector('#entry-form');
const saveButton = document.querySelector('#save');
const statusLine = document.querySelector('#status');
const nameInput = document.querySelector('#name');
const messageInput = document.querySelector('#message');

const listArea = document.querySelector('#list-area');
const findIdInput = document.querySelector('#find-id');
const btnFind = document.querySelector('#btn-find');
const btnLoadAll = document.querySelector('#btn-load-all');

const editWrap = document.querySelector('#edit-form-wrap');
const editId = document.querySelector('#edit-id');
const editName = document.querySelector('#edit-name');
const editMessage = document.querySelector('#edit-message');
const btnUpdate = document.querySelector('#btn-update');
const btnDelete = document.querySelector('#btn-delete');
const btnCancelEdit = document.querySelector('#btn-cancel-edit');

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    return map[char];
  });
}

function setStatus(message, type = '') {
  statusLine.textContent = message;
  statusLine.className = `status ${type}`.trim();
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      apikey: API_PUBLIC_KEY,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });

  if (!response.ok) {
    let detail = '';
    try {
      detail = await response.text();
    } catch {
      detail = '';
    }
    throw new Error(`HTTP ${response.status} ${detail}`.trim());
  }

  if (response.status === 204) return [];
  return response.json();
}

function renderList(rows) {
  listArea.innerHTML = '';

  if (!rows || rows.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = '[]';
    listArea.appendChild(empty);
    return;
  }

  rows.forEach((row) => {
    const card = document.createElement('article');
    card.className = 'entry';
    card.innerHTML = `
      <div class="entry-head">
        <div>
          <div class="entry-name">${escapeHtml(row.name)}</div>
          <div class="entry-id">id: ${escapeHtml(row.id)}</div>
        </div>
        <button type="button" class="btn ghost edit-btn" data-id="${escapeHtml(row.id)}" data-name="${escapeHtml(row.name)}" data-message="${escapeHtml(row.message)}">수정 선택</button>
      </div>
      <div class="entry-message">${escapeHtml(row.message)}</div>
    `;
    listArea.appendChild(card);
  });

  document.querySelectorAll('.edit-btn').forEach((button) => {
    button.addEventListener('click', () => {
      editId.value = button.dataset.id;
      editName.value = button.dataset.name;
      editMessage.value = button.dataset.message;
      editWrap.classList.remove('hidden');
      editWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}

async function loadAll() {
  const query = `/rest/v1/guestbook?book_id=eq.${encodeURIComponent(
    BOOK_ID
  )}&select=id,name,message`;
  const rows = await request(query);
  renderList(rows);
}

async function findOneById(idValue) {
  const id = String(idValue || '').trim();
  if (!/^\d+$/.test(id)) {
    setStatus('숫자 글 번호를 입력하세요.', 'error');
    return;
  }

  const query = `/rest/v1/guestbook?id=eq.${encodeURIComponent(
    id
  )}&book_id=eq.${encodeURIComponent(BOOK_ID)}&select=id,name,message`;
  const rows = await request(query);
  renderList(rows);

  if (rows.length === 0) {
    setStatus(`id ${id} 조회 결과: []`, 'success');
  } else {
    setStatus(`id ${id} 조회 완료`, 'success');
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (saveButton.disabled) return;

  const name = nameInput.value.trim();
  const message = messageInput.value.trim();

  if (!name || !message) {
    setStatus('별명과 메시지를 모두 입력하세요.', 'error');
    return;
  }

  saveButton.disabled = true;
  nameInput.readOnly = true;
  messageInput.readOnly = true;
  setStatus('저장 중...');

  try {
    const rows = await request('/rest/v1/guestbook', {
      method: 'POST',
      headers: { Prefer: 'return=representation' },
      body: JSON.stringify({ book_id: BOOK_ID, name, message })
    });

    setStatus(`저장 완료 · 글 번호 ${rows[0].id}`, 'success');
    form.reset();
    await loadAll();
  } catch (error) {
    setStatus(`저장 실패: ${error.message}`, 'error');
  } finally {
    nameInput.readOnly = false;
    messageInput.readOnly = false;
    saveButton.disabled = false;
  }
});

btnLoadAll.addEventListener('click', async () => {
  try {
    setStatus('목록을 불러오는 중...');
    await loadAll();
    setStatus('목록 불러오기 완료', 'success');
  } catch (error) {
    setStatus(`목록 불러오기 실패: ${error.message}`, 'error');
  }
});

btnFind.addEventListener('click', () => {
  findOneById(findIdInput.value).catch((error) => {
    setStatus(`조회 실패: ${error.message}`, 'error');
  });
});

findIdInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    btnFind.click();
  }
});

btnUpdate.addEventListener('click', async () => {
  const id = editId.value;
  const name = editName.value.trim();
  const message = editMessage.value.trim();

  if (!id || !name || !message) {
    setStatus('수정할 이름과 메시지를 입력하세요.', 'error');
    return;
  }

  btnUpdate.disabled = true;
  try {
    await request(
      `/rest/v1/guestbook?id=eq.${encodeURIComponent(id)}&book_id=eq.${encodeURIComponent(
        BOOK_ID
      )}`,
      {
        method: 'PATCH',
        headers: { Prefer: 'return=representation' },
        body: JSON.stringify({ name, message })
      }
    );
    setStatus(`글 번호 ${id} 수정 완료`, 'success');
    editWrap.classList.add('hidden');
    await loadAll();
  } catch (error) {
    setStatus(`수정 실패: ${error.message}`, 'error');
  } finally {
    btnUpdate.disabled = false;
  }
});

btnDelete.addEventListener('click', async () => {
  const id = editId.value;
  if (!id) return;

  const confirmed = window.confirm(`글 번호 ${id}를 정말 삭제할까요?`);
  if (!confirmed) return;

  btnDelete.disabled = true;
  try {
    await request(
      `/rest/v1/guestbook?id=eq.${encodeURIComponent(id)}&book_id=eq.${encodeURIComponent(
        BOOK_ID
      )}`,
      {
        method: 'DELETE',
        headers: { Prefer: 'return=representation' }
      }
    );

    setStatus(`글 번호 ${id} 삭제 완료. 같은 번호로 조회합니다.`, 'success');
    editWrap.classList.add('hidden');
    findIdInput.value = id;
    await findOneById(id);
  } catch (error) {
    setStatus(`삭제 실패: ${error.message}`, 'error');
  } finally {
    btnDelete.disabled = false;
  }
});

btnCancelEdit.addEventListener('click', () => {
  editWrap.classList.add('hidden');
});

loadConfig().then((ready) => {
  saveButton.disabled = !ready;
  btnFind.disabled = !ready;
  btnLoadAll.disabled = !ready;
  btnUpdate.disabled = !ready;
  btnDelete.disabled = !ready;

  if (ready) {
    loadAll().catch((error) => {
      setStatus(`목록 불러오기 실패: ${error.message}`, 'error');
    });
  }
});
