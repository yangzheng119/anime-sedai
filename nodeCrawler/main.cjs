// 从bangumi API获取动画数据
const axios = require('axios');


const parseEnglishName = (anime) => {
    try{
        const names = anime.infobox[1].value;
        // names是一个数组，过滤出最后一个不含中/日文的字符串
        const enName = names
            .map(item => item.v)
            .filter(name => !/[\u4e00-\u9fa5\u3040-\u309f\u30a0-\u30ff]/.test(name))
            .pop();
        return enName;
    }catch(err){
        return '';
    }
}



const getInfoByYear = async (year) => {
    const data = JSON.stringify({
        "keyword": "",
        "filter": {
            "type": [
                2
            ],
            "air_date": [
                `>=${year}-01-01`,
                `<${year+1}-01-01`
            ],
            "rank": [
                ">0"
            ],
            "meta_tags": [
                "TV",
                "日本"
            ]
        },
        "sort": "rank"
    });
    let offset = 0;
    let dataList = [];
    while(1){
        const config = {
            method: 'post',
            url: `https://api.bgm.tv/v0/search/subjects?limit=30&offset=${offset}`,
            headers: {
                'Authorization': 'Bearer 8LataWqrncSwyCnPfMYn0alHEjxr8k81vqKoBsz9',
                'Content-Type': 'application/json',
                'User-Agent': 'yangzheng/123'
            },
            data: data
        };
        const response = await axios(config);
        // 解析数组并归一化
        // 保留每部动漫的中英日标题、评分、评论数
        dataList.push(...response.data.data.map(anime => {
            return {
                titleZh: anime.name_cn || anime.name,
                titleEn: parseEnglishName(anime) || anime.name,
                titleJa: anime.name,
                score: anime.rating.score,
                commentCount: anime.rating.total,
            }
        }));
        offset = offset + 20;
        if(response.data.data.length < 20){
            console.log('获取完成，offset=', offset);
            break;
        }
        console.log('准备获取第',year,'年', offset, '个，','共', response.data.total, '个');
        await new Promise(resolve => setTimeout(resolve, 500));
    }
    // dataList按commentCount从大到小排序，且按titleJa去重
    dataList = dataList
        .sort((a, b) => b.commentCount - a.commentCount)
        .filter((item, index, arr) => arr.findIndex(t => t.titleJa === item.titleJa) === index);

    return dataList;
}


const getYears = async () => {
    const result = {};
    for(let year = 2006; year <= 2026; year++){
        console.log('正在获取', year);
        // 等待1秒，避免被ban
        await new Promise(resolve => setTimeout(resolve, 1000));
        result[year] = await getInfoByYear(year);
        console.log(year, '获取完成');
    }
    return result;
}

const main = async () => {
    const result = await getYears();
    // 把result写入文件
    require('fs').writeFileSync('./anime.json', JSON.stringify(result, null, 2));
    console.log('所有数据获取完成');
    console.log('数据已写入anime.json文件');
}

main();




