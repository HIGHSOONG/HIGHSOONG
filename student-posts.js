
/* =========================================
   숭이고등학교 학생생활 포토갤러리
   게시글 및 가짜 댓글 데이터
========================================= */

window.STUDENT_POSTS = [

    {
        id: "03",
        title: "학칙을 잘 지킵시다.",
        date: "2026.06.15",
        author: "302 담임",
        images: ["image/rule (1).jpg",
            "image/rule (2).jpg",
            "image/rule (3).jpg"
        ],
        body: "점심 별로라고 담 넘지 말자",
        comments: []
    },

    {
        id: "04",
        title: "여름이다~",
        date: "2026.06.12",
        author: "학생생활부",
        images: [
            "image/summer (1).jpg",
            "image/summer (2).jpg",
            "image/summer (3).jpg",
            "image/summer (4).jpg",
            "image/summer (5).jpg",
            "image/summer (6).jpg",
            "image/summer (7).jpg",
            "image/summer (8).jpg",
            "image/summer (9).jpg",
            "image/summer (10).jpg",
            "image/summer (11).jpg",
            "image/summer (12).jpg",
            "image/summer (13).jpg",
            "image/summer (14).jpg",
            "image/summer (15).jpg",
            "image/summer (16).jpg",
            "image/summer (17).jpg",
            "image/summer (18).jpg",
            "image/summer (19).jpg",
            "image/summer (20).jpg",
            "image/summer (21).jpg",
            "image/summer (22).jpg"
        ],
        body: "더워...",
        comments: []
    },

    {
        id: "snack",
        title: "매점 털었다!!",
        date: "2026.06.01",
        author: "30208 노유나",
        images: [
            "image/lunchtime (1).jpg",
            "image/lunchtime (2).jpg",
            "image/lunchtime (3).jpg",
            "image/lunchtime (4).jpg"

        ],
        body: "1반이랑 피구 대항전 했는데 1반 가뿐하게 이겼다. ㅋㅋㅋㅋㅋ 나이스 \n 1반 김하츄 눈물 흘리며 결제하는 거 잘 봤다~",
        comments: [
            {
                name: "30108 김하츄",
                date: "2026-06-01",
                text: "매점에서 5만원 넘게 쓸 수가 있는 거임?",
                likes: 18,
                reply: {
                    name: "30228 카르멘",
                    date: "2026-06-01",
                    text: "좋아요 말고 슬퍼요 버튼이 필요한데...?",
                    likes: 7
                }
            }
        ]
    },

      {
        id: "school",
        title: "예절학교를 다녀왔습니다.",
        date: "2026.05.20",
        author: "30208 노유나",
        images: [
            "image/school (1).jpg",
            "image/school (2).jpg",
            "image/school (3).jpg",
            "image/school (4).jpg",
            "image/school (5).jpg"
   

        ],
        body: "너무 완벽해서 배울 게 없었다~",
        comments: []
    },

    {
        id: "everland",
        title: "에버랜드 현장체험학습!!!",
        date: "2026.05.14",
        author: "30208 노유나",
        thumbnail: "image/everland (2).jpg",

        images: [
            "image/everland (2).jpg",
            "image/everland (1).jpg",
            "image/everland (3).jpg",
            "image/everland (4).jpg",
            "image/everland (5).jpg",
        ],

        body: "에버랜드 가서 김다현이랑 티익스 3번 탔음 ㅋㅋㅋㅋㅋ",
        comments: []
    },

    {
        id: "picture",
        title: "302 단체 사진",
        date: "2026.04.17",
        author: "302 담임",

        images: [
            "image/picture (1).jpg",
            "image/picture (2).jpg",
            "image/picture (3).jpg"
        ],
        body: "단체 사진 한 번 찍기 힘들다. 드디어 찍은 단체 사진~",
        comments: [
            {
                name: "30217 정이안",
                date: "2026-04-17",
                
                likes: 18,

                images: ["image/picture (4).jpg",],
                text: "쌤 간식 감사합니다!!!",

                reply: {
                    name: "30208 노유나",
                    date: "2026-04-17",
                    text: "붕빵여신들",
                    likes: 7
                }
            },
        ]

    },

    {
        id: "winter",
        title: "동복 졸업사진 촬영",
        date: "2026.03.18",
        author: "30208 노유나",
        thumbnail: "image/winter (6).jpg",

        images: [
            "image/winter (6).jpg",
            "image/winter (1).jpg",
            "image/winter (2).jpg",
            "image/winter (3).jpg",
            "image/winter (4).jpg",
            "image/winter (5).jpg",
    
            "image/winter (7).jpg",
            "image/winter (8).jpg",
            "image/winter (9).jpg",
            "image/winter (10).jpg",
            "image/winter (11).jpg",
            "image/winter (12).jpg",
            "image/winter (13).jpg",
            "image/winter (14).jpg",
            "image/winter (15).jpg",
            "image/winter (16).jpg",
            "image/winter (17).jpg",
            "image/winter (18).jpg",

        ],

        body: "...",
        comments: []
    },


    {
        id: "science",
        title: "제18회 숭이고 과학발명품경진대회 현장",
        author: "302 담임",

        thumbnail: "image/science (7).jpg",
        date: "2026-03-14",
        images: [
            "image/science (4).jpg",
            "image/science (5).jpg",
            "image/science (6).jpg",
            "image/science (7).jpg",
            "image/science (3).jpg",
            "image/science (8).jpg"
        ],
        body: "과학발명품경진대회 우수상은 우리 반 유나~ \n다들 열정적으로 참여했던 것 같네 ㅎㅎ",
        comments: [
            {
                name: "30208 노유나",
                date: "2026-03-14",
                text: "내년엔 대상이 목표!!!!",
                likes: 18,
                reply: {
                    name: "30521 최지우",
                    date: "2026-03-14",
                    text: "너 졸업은 안 해...?",
                    likes: 7
                }
            },
            {
                name: "30205 김나연",
                date: "2026-03-14",
                text: "저 모자도 발명품인 줄 몰랐는데...",
                likes: 9,
                reply: {
                    name: "30507 김주은",
                    date: "2026-03-14",
                    text: "인정",
                    likes: 7
                }
            }
        ]
    },


    {
        id: "08",
        title: "3학년 2반 파이팅!!!",
        date: "2026.03.04",
        author: "30208 노유나",

        thumbnail: "image/firstday-02.jpg",

        images: [
            "image/firstday-01.jpg",
            "image/firstday-02.jpg",
            "image/firstday-03.jpg"
        ],
        body: "개학은 싫다... 하지만 우리 반 너무 좋은 듯? ㅎㅎ",
        comments: []
    }
];

