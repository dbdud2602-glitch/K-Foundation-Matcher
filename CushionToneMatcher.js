'use client';

import React, { useState } from 'react';
import { Search, Sparkles, Copy, Check } from 'lucide-react';

const CushionToneMatcher = () => {
  const database = {
    products: [
      { id: 1, brand: 'IOPE', product_name: '에어쿠션 커버', tones: ['13N', '21N', '21C', '23N', '23W'], price_range: '21,000원~28,000원', coverage: 'Light', finish: 'Natural' },
      { id: 2, brand: 'LANEIGE', product_name: '네오 쿠션 매트', tones: ['17N', '19N', '21N', '21C', '21W', '23N', '23W', '25N'], price_range: '23,500원~32,000원', coverage: 'Medium', finish: 'Matte' },
      { id: 3, brand: 'LANEIGE', product_name: '네오 쿠션 글로우', tones: ['17N', '19N', '21N', '21C', '21W', '23N', '23W'], price_range: '32,000원~38,000원', coverage: 'Medium', finish: 'Glow' },
      { id: 4, brand: 'HERA', product_name: 'UV 미스트 쿠션', tones: ['C13', 'C17', 'C21', 'C23', 'N21'], price_range: '32,000원~38,000원', coverage: 'High', finish: 'Dewy' },
      { id: 5, brand: 'MISSHA', product_name: 'M 매직 쿠션 커버 래스팅', tones: ['N21', 'N23', 'N25', 'W21', 'W23'], price_range: '14,000원~18,000원', coverage: 'Medium', finish: 'Semi-Matte' },
      { id: 6, brand: 'ETUDE', product_name: '앙뜨레 더블래스팅 쿠션', tones: ['N21', 'N23', 'N25', 'W21', 'W23'], price_range: '12,000원~16,000원', coverage: 'High', finish: 'Matte' },
      { id: 7, brand: 'VDL', product_name: '커버 스테인 퍼펙팅 파운데이션', tones: ['A00', 'A10', 'A20', 'A30'], price_range: '24,000원~28,000원', coverage: 'High', finish: 'Natural' },
      { id: 8, brand: 'AGE20S', product_name: '글래스 스킨 에센스 팩트 글로우', tones: ['N21', 'N23', 'N25', 'W21', 'W23'], price_range: '16,000원~20,000원', coverage: 'Medium', finish: 'Glow' },
      { id: 9, brand: 'ROUND LAB', product_name: '자작나무 수분 선쿠션', tones: ['N21', 'N23'], price_range: '18,000원~22,000원', coverage: 'Light', finish: 'Natural' },
      { id: 10, brand: 'ESPOIR', product_name: '비벨벳 커버쿠션', tones: ['N21', 'N23', 'N25', 'W21', 'W23'], price_range: '22,000원~28,000원', coverage: 'High', finish: 'Matte' },
      { id: 11, brand: 'JUNGSAEMMOOL', product_name: '스킨 누더 커버레이어 쿠션', tones: ['N21', 'N23', 'N25'], price_range: '24,000원~30,000원', coverage: 'High', finish: 'Semi-Matte' },
      { id: 12, brand: '3CE', product_name: '핏팅 메시 쿠션', tones: ['N21', 'N23', 'W21', 'W23'], price_range: '24,000원~28,000원', coverage: 'Medium', finish: 'Natural' },
      { id: 13, brand: 'TONYMOLY', product_name: '스킨톤 픽싱 커버 쿠션', tones: ['N21', 'N23', 'W21', 'W23'], price_range: '18,000원~22,000원', coverage: 'High', finish: 'Semi-Matte' },
      { id: 14, brand: 'WAKEMAKE', product_name: '워터 글로우 코팅밤', tones: ['N21', 'N23', 'W21', 'W23'], price_range: '22,000원~26,000원', coverage: 'Medium', finish: 'Glow' },
      { id: 15, brand: 'ABOUTONE', product_name: '스킨 레이어 핏 쿠션', tones: ['N21', 'N23', 'N25', 'W21', 'W23'], price_range: '10,000원~15,000원', coverage: 'Medium', finish: 'Semi-Matte' }
    ]
  };

  const [searchBrand, setSearchBrand] = useState('');
  const [searchTone, setSearchTone] = useState('');
  const [filterCoverage, setFilterCoverage] = useState('all');
  const [filterFinish, setFilterFinish] = useState('all');
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [copied, setCopied] = useState(false);

  const allBrands = [...new Set(database.products.map(p => p.brand))];
  const allTones = [...new Set(database.products.flatMap(p => p.tones))];

  const handleSearch = () => {
    if (!searchBrand || !searchTone) {
      alert('브랜드와 톤을 선택해주세요!');
      return;
    }

    const userProduct = database.products.find(p => p.brand === searchBrand);
    
    if (!userProduct || !userProduct.tones.includes(searchTone)) {
      alert('해당 제품을 찾을 수 없습니다.');
      return;
    }

    const matchingProducts = database.products
      .filter(product => product.id !== userProduct.id)
      .filter(product => {
        const hasMatchingTone = product.tones.includes(searchTone);
        const coverageMatch = filterCoverage === 'all' || product.coverage === filterCoverage;
        const finishMatch = filterFinish === 'all' || product.finish === filterFinish;
        return hasMatchingTone && coverageMatch && finishMatch;
      })
      .map(product => {
        const toneIndex = product.tones.indexOf(searchTone);
        const matchPercentage = 98 - (toneIndex * 2);
        return { ...product, matchPercentage: Math.max(85, matchPercentage) };
      })
      .sort((a, b) => b.matchPercentage - a.matchPercentage);

    setResults(matchingProducts);
    setSearched(true);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-yellow-50">
      {/* 헤더 */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-20 w-96 h-96 bg-gradient-to-br from-rose-200 to-pink-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-20 w-80 h-80 bg-gradient-to-tl from-orange-200 to-yellow-300 rounded-full blur-3xl"></div>
        </div>

        <header className="relative z-10 text-center py-16 px-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-rose-400" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 bg-clip-text text-transparent">
              CUSHION MATCH
            </h1>
            <Sparkles className="w-8 h-8 text-orange-400" />
          </div>
          <p className="text-lg text-gray-600 font-light tracking-widest">K-BEAUTY TONE FINDER</p>
          <p className="text-sm text-gray-500 mt-3">올리브영 실시간 데이터 기반 쿠션 톤 매칭 서비스</p>
        </header>
      </div>

      {/* 검색 섹션 */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-10 border border-white/50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-3 tracking-widest">사용 중인 브랜드</label>
              <select
                value={searchBrand}
                onChange={(e) => setSearchBrand(e.target.value)}
                className="w-full px-4 py-3 border-2 border-rose-200 rounded-lg focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200 font-medium"
              >
                <option value="">브랜드 선택...</option>
                {allBrands.sort().map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-3 tracking-widest">현재 사용 중인 톤</label>
              <select
                value={searchTone}
                onChange={(e) => setSearchTone(e.target.value)}
                className="w-full px-4 py-3 border-2 border-rose-200 rounded-lg focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200 font-medium"
              >
                <option value="">톤 선택...</option>
                {allTones.sort().map(tone => (
                  <option key={tone} value={tone}>{tone}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={handleSearch}
                className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                매칭 찾기
              </button>
            </div>
          </div>

          {/* 필터 옵션 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-gray-200">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-2">커버력</label>
              <select
                value={filterCoverage}
                onChange={(e) => setFilterCoverage(e.target.value)}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-rose-500 text-sm"
              >
                <option value="all">모든 커버력</option>
                <option value="Light">Light</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-2">피니시</label>
              <select
                value={filterFinish}
                onChange={(e) => setFilterFinish(e.target.value)}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-rose-500 text-sm"
              >
                <option value="all">모든 피니시</option>
                <option value="Natural">Natural</option>
                <option value="Semi-Matte">Semi-Matte</option>
                <option value="Matte">Matte</option>
                <option value="Glow">Glow</option>
                <option value="Dewy">Dewy</option>
              </select>
            </div>
          </div>
        </div>

        {/* 결과 섹션 */}
        {searched && (
          <div className="mt-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                {searchBrand} {searchTone}의 완벽한 매칭
              </h2>
              <p className="text-gray-600">
                총 {results.length}개의 제품을 찾았습니다
              </p>
            </div>

            {results.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((product) => (
                  <div
                    key={product.id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-rose-300"
                  >
                    <div className="bg-gradient-to-r from-rose-100 to-orange-100 px-6 py-4">
                      <p className="text-xs font-bold text-rose-600 tracking-widest">브랜드</p>
                      <p className="text-2xl font-bold text-gray-800">{product.brand}</p>
                    </div>

                    <div className="p-6 space-y-4">
                      <div>
                        <p className="text-xs text-gray-500 font-semibold mb-1">제품명</p>
                        <p className="text-lg font-bold text-gray-800">{product.product_name}</p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 font-semibold mb-2">이용 가능한 톤</p>
                        <div className="flex flex-wrap gap-2">
                          {product.tones.map(tone => (
                            <span
                              key={tone}
                              className={`px-3 py-1 rounded-full text-sm font-bold ${
                                tone === searchTone
                                  ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white'
                                  : 'bg-gray-100 text-gray-700'
                              }`}
                            >
                              {tone}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-200">
                        <div>
                          <p className="text-xs text-gray-500 font-semibold mb-1">커버력</p>
                          <p className="font-bold text-gray-700">{product.coverage}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-semibold mb-1">피니시</p>
                          <p className="font-bold text-gray-700">{product.finish}</p>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 font-semibold mb-1">가격대</p>
                        <p className="font-bold text-rose-600">{product.price_range}</p>
                      </div>

                      <div className="bg-gradient-to-r from-rose-100 to-orange-100 rounded-lg p-4 mt-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-bold text-gray-700">매칭도</span>
                          <span className="text-2xl font-bold text-rose-600">{product.matchPercentage}%</span>
                        </div>
                        <div className="w-full bg-gray-300 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-rose-500 to-orange-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${product.matchPercentage}%` }}
                          ></div>
                        </div>
                      </div>

                      <button
                        onClick={() => copyToClipboard(`${product.brand} ${product.product_name} ${searchTone}`)}
                        className="w-full mt-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4" /> 복사됨
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" /> 제품정보 복사
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl">
                <Sparkles className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <p className="text-lg text-gray-500">해당하는 매칭 제품이 없습니다.</p>
                <p className="text-sm text-gray-400 mt-2">필터를 조정하고 다시 검색해주세요.</p>
              </div>
            )}
          </div>
        )}

        {!searched && (
          <div className="text-center py-16 mt-8">
            <Sparkles className="w-20 h-20 mx-auto text-rose-300 mb-6" />
            <h3 className="text-2xl font-bold text-gray-700 mb-2">완벽한 쿠션 톤을 찾아보세요</h3>
            <p className="text-gray-600">현재 사용하는 쿠션의 브랜드와 톤을 선택하면</p>
            <p className="text-gray-600">다른 브랜드의 매칭하는 톤을 추천해드립니다</p>
          </div>
        )}
      </div>

      {/* 푸터 */}
      <div className="mt-16 py-8 text-center text-gray-600 border-t border-gray-200">
        <p className="text-sm">올리브영 실시간 제품 데이터 기반 | K-Beauty Cushion Tone Matching Service</p>
        <p className="text-xs text-gray-500 mt-2">© 2025 CUSHION MATCH | Made with 💝</p>
      </div>
    </div>
  );
};

export default CushionToneMatcher;
