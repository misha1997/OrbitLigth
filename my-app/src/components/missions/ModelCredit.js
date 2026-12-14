export default function ModelCredit({ credit }) {
  return credit ? <small className="mission-model-credit"><a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.author}</a>{credit.license && <> · <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a></>}</small> : null;
}

