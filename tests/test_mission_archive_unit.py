import json
import unittest
from pathlib import Path
from unittest.mock import patch

from services import mission_archive as archive


class MissionArchiveTests(unittest.TestCase):
    def test_swift_curve_preserves_uncertainties_and_omits_non_detections(self):
        body = """
        READ TERR 1 2
        ! PC data
        10 1 -1 2.5 .4 -.2
        15 1 -1 nan .1 -.1
        ! PC upper limits
        20 2 -2 0.8 0 0
        ! WT data
        5 1 -1 4 .5 -.3
        """
        self.assertEqual(archive.parse_light_curve(body), [
            {"seconds": 5, "rate": 4, "upper": 0.5, "lower": 0.3, "mode": "WT"},
            {"seconds": 10, "rate": 2.5, "upper": 0.4, "lower": 0.2, "mode": "PC"},
        ])

    def test_featured_curves_have_source_data(self):
        with patch.object(archive, "_read", side_effect=AssertionError("unexpected network request")):
            for event, target in archive.FEATURED_BURSTS.items():
                with self.subTest(event=event):
                    result = archive.swift_curve(event)
                    self.assertEqual(result["target_id"], target)
                    self.assertGreater(len(result["points"]), 0)
                    self.assertTrue(result["qdp"].endswith(f"{target}/curve.qdp"))

    def test_pds_collections_match_the_frontend(self):
        root = Path(__file__).resolve().parents[1]
        content = json.loads((root / "my-app/src/data/missionResearch.json").read_text(encoding="utf-8"))
        for mission, datasets in archive.COLLECTIONS.items():
            with self.subTest(mission=mission):
                self.assertEqual({item["key"]: item["id"] for item in content[mission]["datasets"]}, datasets)

    def test_archive_hides_placeholder_dates_and_retains_original_urls(self):
        summary = archive._product_summary({
            "id": "urn:nasa:pds:magellan_midr:data:example::1.0",
            "start_date_time": "1965-01-01T00:00:00Z",
            "metadata": {"label_url": "/data/example.xml"},
            "properties": {
                "pds:Primary_Result_Summary.pds:processing_level": ["Derived"],
                "ops:Data_File_Info.ops:file_ref": ["https://pds.nasa.gov/data/example.jpg", "javascript:alert(1)"],
            },
        }, "magellan")
        self.assertIsNone(summary["start"])
        self.assertEqual(summary["level"], "Derived")
        self.assertEqual(summary["label"], "https://pds.nasa.gov/data/example.xml")
        self.assertEqual(summary["files"], ["https://pds.nasa.gov/data/example.jpg"])
        self.assertEqual(summary["preview"], summary["files"][0])


if __name__ == "__main__":
    unittest.main()
