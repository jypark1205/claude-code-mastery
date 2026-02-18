function add(a, b) {
    return a + b;
}

console.log(add(1, 2));


// 투두리스트를 가져오는 함수 (유효성 체크 포함)
function getTodoList() {
    const todoList = [
        { id: 1, title: '할일1', completed: false },
        { id: 2, title: '할일2', completed: true },
        { id: 3, title: '할일3', completed: false },
    ];

    // 유효성 체크: 배열인지 확인
    if (!Array.isArray(todoList)) {
        throw new Error('투두리스트는 배열이어야 합니다.');
    }

    // 각 항목의 필수 속성 유효성 체크
    for (const item of todoList) {
        if (typeof item.id !== 'number') {
            throw new Error('id는 숫자여야 합니다.');
        }
        if (typeof item.title !== 'string' || item.title.trim() === "") {
            throw new Error('title은 빈 값이 아닌 문자열이어야 합니다.');
        }
        if (typeof item.completed !== 'boolean') {
            throw new Error('completed는 불리언이어야 합니다.');
        }
    }

    return todoList;
}

console.log(getTodoList());

